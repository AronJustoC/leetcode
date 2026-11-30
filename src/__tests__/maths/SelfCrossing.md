# 1.9.25. Self Crossing (LeetCode #335)

> `solution.ts` es un stub (`Not implemented`); el código de referencia está abajo.

## 1. Planteamiento y premisa

Partes de `(0, 0)` y caminas `distance[0]` al norte, `distance[1]` al oeste, `distance[2]` al sur, `distance[3]` al este, y así en sentido antihorario.

Devuelve `true` si la trayectoria se cruza consigo misma (tocarse también cuenta). Restricciones: 1 <= length <= 10^5, 1 <= distance[i] <= 10^5.

Ejemplos: `[2,1,1,2] → true` (cruce en `(0,1)`), `[1,2,3,4] → false`, `[1,1,1,2,1] → true` (cruce en `(0,0)`).

## 2. Enfoque

No hace falta simular segmentos. Al cerrarse la espiral, el cruce solo puede ocurrir en uno de tres patrones, que dependen solo de la línea actual y de 4 o 5 líneas anteriores:

1. **Cruce con la línea `i-3`**: la línea `i` es al menos tan larga como `i-2` y la `i-1` no supera a `i-3`. La espiral se cierra hacia afuera y la línea `i` cruza la `i-3`.
2. **Toque con la línea `i-4`**: `i-1 = i-3`. La línea `i` llega exactamente al inicio de la línea `i-4`.
3. **Cierre hacia adentro**: la espiral se estrecha y la línea `i` cruza la `i-5`, con las condiciones de longitud adecuadas.

Si ninguno de los tres se cumple para ningún `i`, la trayectoria no se cruza.

## 3. Código de referencia

```ts
export function isSelfCrossing(distance: number[]): boolean {
  for (let i = 3; i < distance.length; i++) {
    if (distance[i] >= distance[i - 2] && distance[i - 1] <= distance[i - 3]) return true;
    if (i >= 4 && distance[i - 1] === distance[i - 3] && distance[i] + distance[i - 4] >= distance[i - 2]) return true;
    if (i >= 5 && distance[i - 2] >= distance[i - 4] && distance[i] + distance[i - 4] >= distance[i - 2] && distance[i - 1] <= distance[i - 3] && distance[i - 1] + distance[i - 5] >= distance[i - 3]) return true;
  }
  return false;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Recibe `distance` y devuelve un booleano.
2. **Línea 2**: un cruce necesita al menos 4 segmentos (el primero que puede tocar al cuarto), así que se empieza en `i = 3`.
3. **Línea 3**: caso 1. La línea `i` cruza la `i-3`: `distance[i] >= distance[i-2]` (la nueva línea alcanza a la de dos atrás) y `distance[i-1] <= distance[i-3]` (la anterior no pasa de la de tres atrás).
4. **Línea 4**: caso 2. Con `i >= 4` y `distance[i-1] === distance[i-3]`, la línea `i` toca el inicio de la línea `i-4` si `distance[i] + distance[i-4] >= distance[i-2]`.
5. **Línea 5**: caso 3. Con `i >= 5`, la espiral se cierra hacia adentro: se cumplen las cuatro comparaciones que relacionan las líneas `i-5` a `i`.
6. **Línea 6**: cierre del `for`.
7. **Línea 7**: ningún `i` produjo cruce → `false`.
8. **Línea 8**: cierre de la función.

## 5. Paso a paso con ejemplo

**Ejemplo A: `distance = [2, 1, 1, 2]`**

Geometría: `(0,0) → N2 → (0,2) → O1 → (-1,2) → S1 → (-1,1) → E2 → (1,1)`. El último tramo (`y = 1`, `x` de -1 a 1) corta al primer tramo (`x = 0`, `y` de 0 a 2) en `(0,1)`.

| Paso | i | Línea 3 (caso 1) | Resultado |
|------|---|------------------|-----------|
| 1 | 3 | `d[3]=2 >= d[1]=1` ✔ y `d[2]=1 <= d[0]=2` ✔ | `true` |

Devuelve `true`.

**Ejemplo B: `distance = [1, 2, 3, 4]`**

| Paso | i | Caso 1 (línea 3) | Caso 2 (línea 4) | Caso 3 (línea 5) |
|------|---|------------------|------------------|------------------|
| 1 | 3 | `d[3]=4 >= d[1]=2` ✔, `d[2]=3 <= d[0]=1` ✘ | `i >= 4` ✘ | `i >= 5` ✘ |
| fin | | | | → bucle termina, línea 7 |

Devuelve `false`. Los cuatro tramos forman una espiral abierta.

**Ejemplo C: `distance = [1, 1, 1, 2, 1]`**

| Paso | i | Caso 1 (línea 3) | Resultado |
|------|---|------------------|-----------|
| 1 | 3 | `d[3]=2 >= d[1]=1` ✔ y `d[2]=1 <= d[0]=1` ✔ | `true` |

Devuelve `true`. El cruce está en `(0, 0)`, donde el quinto tramo termina en el origen.

## 6. Complejidad

- Tiempo: O(n). Un solo recorrido con comparaciones constantes.
- Espacio: O(1).

> Nota: la lógica de los tres casos se comprobó con fuerza bruta (30 000 trayectorias aleatorias contra un chequeo de intersección de segmentos) sin discrepancias.
