# 237. Delete Node in a Linked List

## 1. Planteamiento y premisa

Dada una lista enlazada simple y **solo el nodo `node` a eliminar** (no la cabeza `head`), eliminarlo in-place:

- El valor de `node` deja de existir en la lista.
- La lista pierde un nodo.
- El orden del resto de valores se mantiene.

Restricciones relevantes:

- No hay acceso al nodo anterior, así que no se puede hacer `prev.next = node.next`.
- Los valores son únicos.
- `node` no es el último nodo (siempre existe `node.next`).

## 2. Enfoque

Como no podemos llegar al anterior, **no borramos el nodo; borramos su contenido**:

1. Copiar el valor del siguiente nodo en `node`.
2. Saltar el siguiente nodo: `node.next = node.next.next`.

El nodo siguiente queda huérfano y el recolector de basura lo libera. Desde fuera, la lista se ve como si `node` hubiera sido eliminado.

## 3. Código de referencia

```ts
import { ListNode } from '../../../src/dataStructures/LinkedList';

export function deleteNode(node: ListNode | null): void {
  if (!node?.next) return;
  node.val = node.next.val;
  node.next = node.next.next;
}
```

## 4. Explicación línea por línea

1. `import { ListNode } ...`: importa la clase con `val` y `next`.
2. `export function deleteNode(node: ListNode | null): void {`: recibe solo el nodo a borrar y no devuelve nada (modifica in-place).
3. `if (!node?.next) return;`: si `node` es `null` o no tiene siguiente, no hay nada que hacer. Por las restricciones esto no ocurre; es una guarda defensiva que además permite a TypeScript estrechar `node` y `node.next` a `ListNode`.
4. `node.val = node.next.val;`: copia el valor del siguiente nodo sobre el actual. Ahora el valor a borrar ya no existe en `node`, pero el siguiente sigue existiendo con ese mismo valor duplicado.
5. `node.next = node.next.next;`: reenlaza `node` para que salte el nodo siguiente (el duplicado). Ese nodo queda sin referencias.

## 5. Paso a paso con ejemplo

Lista: `4 → 5 → 1 → 9`. Se borra `5`. Solo recibimos `B` (el nodo con valor 5).

Nodos: `A(4)`, `B(5)`, `C(1)`, `D(9)`. Punteros iniciales:

```
A.next = B
B.next = C
C.next = D
D.next = null

node = B
```

**Paso 1: `node.val = node.next.val`**

`node.next` es `C`, con valor `1`. Copiamos `1` en `B`:

```
B.val = 1          (antes 5)

A(4) → B(1) → C(1) → D(9)
node = B
```

**Paso 2: `node.next = node.next.next`**

`node.next` es `C`, y `C.next` es `D`. Apuntamos `B.next` a `D`:

```
B.next = D         (antes C)

A(4) → B(1) → D(9)
C(1) queda sin referencias (huérfano)
```

**Resultado:** `4 → 1 → 9`. El valor `5` desapareció y el orden de los demás se conserva.

## 6. Complejidad

- **Tiempo:** O(1). Son dos asignaciones, sin recorrer la lista.
- **Espacio:** O(1). No se usan estructuras auxiliares.

Limitación: no funciona si `node` es el último nodo (no hay siguiente que copiar). Las restricciones del problema lo excluyen.
