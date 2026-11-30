# 19. Remove Nth Node From End of List

Fuente: `ejercicios/1.2-linkedLists/1.2.12-remove-nth-node-from-end-of-list/`
Dificultad: Media

## 1. Planteamiento y premisa

Dada la cabeza `head` de una lista enlazada simple, elimina el n-ésimo nodo contando desde el final y devuelve la cabeza.

- `1 <= sz <= 30`, `1 <= n <= sz`, donde `sz` es el número de nodos.
- Follow-up: resolverlo en una sola pasada.

Premisa clave: no se conoce la longitud de la lista, y contar requiere recorrerla entera. Para hacerlo en una pasada hay que mantener una distancia fija entre dos punteros.

Caso borde: si hay que eliminar la cabeza (`n = sz`), no existe un nodo anterior. El nodo centinela (`dummy`) evita ese caso especial.

## 2. Enfoque

- **Nodo centinela:** `dummy` apunta a `head`. Así todo nodo tiene un predecesor, incluida la cabeza.
- **Dos punteros:** `fast` avanza `n + 1` pasos desde `dummy`. Entre `slow` y `fast` queda una separación de `n + 1` nodos.
- **Desplazamiento:** ambos avanzan a la vez hasta que `fast` sale de la lista (`null`). Entonces `slow` está justo antes del nodo a eliminar.
- **Eliminación:** `slow.next = slow.next.next`.
- **Resultado:** `dummy.next`, que sigue siendo válido aunque se haya eliminado la cabeza original.

## 3. Código de referencia

```ts
import { ListNode } from '../../../src/dataStructures/LinkedList';

export function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
  const dummy = new ListNode(0, head);
  let fast: ListNode | null = dummy;
  let slow: ListNode = dummy;

  for (let i = 0; i <= n; i++) {
    fast = fast!.next;
  }

  while (fast !== null) {
    fast = fast.next;
    slow = slow.next!;
  }

  slow.next = slow.next!.next;
  return dummy.next;
}
```

## 4. Explicación línea por línea

1. `const dummy = new ListNode(0, head);` crea el centinela, con `dummy.next = head`.
2. `let fast: ListNode | null = dummy;` el puntero rápido empieza en el centinela.
3. `let slow: ListNode = dummy;` el puntero lento también empieza en el centinela. Nunca es `null`.
4. (línea vacía)
5. `for (let i = 0; i <= n; i++) {` avanza `fast` exactamente `n + 1` veces.
6. `fast = fast!.next;` un paso adelante. Nunca se llama `.next` sobre `null`, porque con `n = sz` el último paso deja `fast` en `null` sin desreferenciarlo.
7. `}` fin de la fase de separación.
8. `while (fast !== null) {` mientras `fast` siga dentro de la lista.
9. `fast = fast.next;` `fast` avanza un paso.
10. `slow = slow.next!;` `slow` avanza a la vez, manteniendo la separación de `n + 1`.
11. `}` fin del desplazamiento. `slow` queda justo antes del nodo a eliminar.
12. `slow.next = slow.next!.next;` salta el nodo objetivo, que queda sin referencias.
13. `return dummy.next;` la nueva cabeza, válida también si se eliminó la original.

## 5. Paso a paso: `1 → 2 → 3 → 4 → 5`, `n = 2`

Resultado esperado: `1 → 2 → 3 → 5`.

Fase 1: `fast` avanza `n + 1 = 3` pasos.

| Paso | Acción | `dummy` | `fast` | `slow` |
|------|--------|---------|--------|--------|
| 0 | inicio | 0 | `dummy` (0) | `dummy` (0) |
| 1 | `fast = fast.next` | 0 | `1` | `dummy` (0) |
| 2 | `fast = fast.next` | 0 | `2` | `dummy` (0) |
| 3 | `fast = fast.next` | 0 | `3` | `dummy` (0) |

Fase 2: `fast` y `slow` avanzan juntos mientras `fast !== null`.

| Iteración | Antes | Acción | `fast` | `slow` |
|-----------|-------|--------|--------|--------|
| 1 | `fast=3`, `slow=dummy` | `fast = 4`, `slow = 1` | `4` | `1` |
| 2 | `fast=4`, `slow=1` | `fast = 5`, `slow = 2` | `5` | `2` |
| 3 | `fast=5`, `slow=2` | `fast = null`, `slow = 3` | `null` | `3` |

Ahora `fast === null` y el bucle termina. `slow` es el nodo `3`, justo antes del objetivo `4`.

Fase 3: eliminación.

- `slow.next` es `4`. Se ejecuta `slow.next = slow.next.next`, es decir `3.next = 5`.
- La lista queda `dummy → 1 → 2 → 3 → 5`.
- `return dummy.next` devuelve `1 → 2 → 3 → 5`.

## 6. Complejidad

- **Tiempo:** O(n). Una pasada sobre la lista: `n + 1` pasos para `fast`, y después como mucho `sz - n` iteraciones más.
- **Espacio:** O(1). Solo se usan el centinela y dos punteros.
