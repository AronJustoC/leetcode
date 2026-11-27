# Arquitectura: ecommerce multi-tenant (monolito modular)

Diseño para una plataforma donde varias tiendas comparten el mismo sistema (estilo Shopify o VTEX, a menor escala), dimensionada para un pico de unos **100 mil usuarios conectados a la vez**.

## Qué significa esa carga

Si cada comprador pide una página cada 20 a 30 segundos, 100 mil usuarios conectados generan unas **3.000 a 5.000 peticiones por segundo**. La mayoría son lecturas (catálogo, fichas de producto, imágenes) que la CDN puede servir desde caché. Al servidor de origen llegarían unas **500 a 1.500 por segundo**, y los checkouts serían muchos menos.

Conclusión: **no hacen falta pods ni microservicios**, pero el diseño debe quedar listo para separar tiendas más adelante.

## Diagrama

```mermaid
flowchart TD
    U["Compradores<br/>tienda-a.com, tienda-b.pe"] --> CDN["CDN<br/>caché de páginas e imágenes"]
    CDN --> APP["Monolito modular sin estado<br/>varias réplicas · resuelve el tenant en cada request"]
    APP --> PG[("PostgreSQL<br/>tenant_id + RLS")]
    APP --> R[("Redis<br/>caché, sesiones")]
    APP --> Q["Cola + workers<br/>emails, webhooks, reportes"]
    APP --> S["Búsqueda<br/>índice por tenant"]
    APP --> OBJ[("Almacenamiento de objetos<br/>imágenes")]
```

Todo el código se comparte entre tenants. Todos los datos van separados por `tenant_id`.

## Decisiones clave (de mayor a menor importancia)

### 1. Monolito modular, no microservicios

Es lo que hace Shopify a una escala mil veces mayor. Separa el código en módulos con fronteras claras, pero despliégalo como **una sola aplicación**. Con un equipo pequeño, los microservicios cuestan más de lo que aportan.

Módulos sugeridos:

| Módulo | Responsabilidad |
|---|---|
| `tenancy` | Tiendas, dominios, planes, resolución del tenant |
| `catalog` | Productos, variantes, categorías, precios |
| `cart` | Carritos y sesiones de compra |
| `checkout` | Pago, impuestos, envío, confirmación |
| `orders` | Pedidos, estados, devoluciones |
| `inventory` | Stock y reservas |
| `admin` | Panel del comerciante |

Regla: un módulo no lee las tablas de otro; lo llama por su interfaz pública.

### 2. Esquema compartido con `tenant_id` en cada tabla

Una sola base PostgreSQL, y cada fila lleva el id de su tienda. Activa **Row Level Security (RLS)** para que la base de datos misma impida que una tienda lea datos de otra, aunque el código tenga un bug. Es el riesgo número uno de este tipo de sistemas.

```sql
CREATE TABLE products (
  id          bigserial PRIMARY KEY,
  tenant_id   bigint NOT NULL REFERENCES tenants(id),
  name        text   NOT NULL,
  price_cents integer NOT NULL
);
CREATE INDEX ON products (tenant_id);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE products FORCE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation ON products
  USING (tenant_id = current_setting('app.tenant_id')::bigint);
```

En cada request o transacción, la aplicación fija el tenant:

```sql
SET LOCAL app.tenant_id = '42';
```

La aplicación debe conectarse con un usuario de base de datos que **no** sea dueño de las tablas ni tenga `BYPASSRLS`.

### 3. Resolver el tenant en la entrada

Un middleware toma el dominio, busca en una tabla `dominio → tenant` (en caché en Redis) y fija el tenant para todo el request. Es la versión pequeña del *Sorting Hat* de Shopify.

```text
request (Host: tienda-b.pe)
  → Redis: domain:tienda-b.pe  → { tenant_id: 42, cell: "main" }
     (si no está: consulta tabla domains y guarda en Redis)
  → contexto del request: tenant_id = 42
  → conexión a la base de la celda "main" + SET LOCAL app.tenant_id
```

### 4. Prepararse para crecer sin construirlo todavía

Agrega a la misma tabla una columna `cell` (o `shard`), aunque al principio todas las tiendas apunten a la misma base.

```sql
CREATE TABLE domains (
  domain    text PRIMARY KEY,
  tenant_id bigint NOT NULL REFERENCES tenants(id),
  cell      text NOT NULL DEFAULT 'main'
);
```

Si mañana una tienda grande ahoga a las demás, se mueve a su propia base cambiando una fila, sin reescribir nada.

### 5. Servidores sin estado detrás de la CDN

- Sesiones en **Redis**, imágenes en **almacenamiento de objetos** (S3 o compatible).
- Para un pico basta con agregar réplicas de la aplicación.
- **Cachea en la CDN** las páginas de catálogo y producto, por tienda (la clave de caché incluye el dominio).
- **Nunca caches** el carrito, el checkout ni nada con datos del usuario.

### 6. Proteger el checkout

- **Límites de peticiones por tienda**, para que la venta flash de una no tumbe a las demás.
- **Descontar inventario** dentro de una transacción con bloqueo de fila, para no vender más de lo que hay:

```sql
UPDATE inventory
   SET quantity = quantity - 1
 WHERE tenant_id = 42 AND variant_id = 1001 AND quantity >= 1
RETURNING quantity;
-- 0 filas afectadas = sin stock
```

- Emails, webhooks y reportes van a la **cola**, fuera del request.

## Despliegue por etapas

| Etapa | Infraestructura |
|---|---|
| 1. Lanzamiento | 1 VPS con Docker Compose (app, PostgreSQL, Redis, workers, búsqueda) + CDN + almacenamiento de objetos + backups fuera del servidor |
| 2. Primeras tiendas con tráfico | 2 servidores: uno para app y workers, otro solo para PostgreSQL y Redis, conectados por red privada |
| 3. Antes del pico de 100 mil | 2+ servidores de app detrás de un balanceador; PostgreSQL gestionado o con réplica |

Como la aplicación no guarda estado, pasar de una etapa a otra es agregar máquinas, no reescribir código.

## Antes de escribir código

- **Considera no partir de cero.** Motores open source de comercio headless como Saleor o Medusa ya resuelven catálogo, carrito y pedidos. Hay que revisar cuánto soporte multi-tienda trae cada uno, pero pueden ahorrar meses.
- **Haz una prueba de carga antes del primer pico real** (k6 o Locust), simulando el escenario de 100 mil usuarios, para ver si el cuello de botella es la base de datos o el checkout.
- **Mide qué porcentaje de las peticiones resuelve la CDN.** Si cachea el 80–90%, todo lo demás es fácil.

## Pregunta abierta

¿Los 100 mil usuarios vendrán de una sola tienda grande o de muchas tiendas pequeñas? Eso define cuánto aislamiento hace falta desde el día uno (una tienda grande puede justificar su propia celda desde el inicio).
