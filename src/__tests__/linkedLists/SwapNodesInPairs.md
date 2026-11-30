# 24. Swap Nodes in Pairs

**Fuente:** [README](/run/media/aron/32E46D85E46D4C63/leetcode/ejercicios/1.2-linkedLists/1.2.11-swap-nodes-in-pairs/README.md) · [solution.ts](/run/media/aron/32E46D85E46D4C63/leetcode/ejercicios/1.2-linkedLists/1.2.11-swap-nodes-in-pairs/solution.ts)

## 1. Planteamiento y premisa

Dada una lista enlazada, intercambia cada dos nodos adyacentes y devuelve la nueva cabeza.

- Hay que reapuntar los nodos (`next`), no intercambiar los valores (`val`).
- Si el número de nodos es impar, el último nodo se queda en su lugar.
- Restricciones: 0 a 100 nodos, `0 <= Node.val <= 100`.

Ejemplos:

| Entrada | Salida |
|---------|--------|
| `[1,2,3,4]` | `[2,1,4,3]` |
| `[]` | `[]` |
| `[1]` | `[1]` |
| `[1,2,3]` | `[2,1,3]` |

## 2. Enfoque

1. **Nodo centinela:** creamos un nodo ficticio `sentinel` cuyo `next` apunta a `head`. Así el primer par se trata igual que el resto y no hay que manejar la cabeza como caso especial.
2. **Cambiar de dos en dos:** un puntero `prev` recorre la lista. En cada iteración toma el par `first` (`prev.next`) y `second` (`first.next`), y los intercambia reapuntando tres enlaces.
3. **Avanzar:** `prev` pasa a `first`, que ahora es el último nodo del par ya intercambiado.
4. **Resultado:** `sentinel.next` es la nueva cabeza.

## 3. Código de referencia

```ts
import { ListNode } from '../../../src/dataStructures/LinkedList';

export function swapPairs(head: ListNode | null): ListNode | null {
  const sentinel = new ListNode(0, head);
  let prev: ListNode = sentinel;

  while (prev.next !== null && prev.next.next !== null) {
    const first: ListNode = prev.next;
    const second: ListNode = prev.next.next;

    first.next = second.next;
    second.next = first;
    prev.next = second;

    prev = first;
  }

  return sentinel.next;
}
```

## 4. Explicación línea por línea

1. `import { ListNode } ...`: importa la clase de nodo del proyecto.
2. `export function swapPairs(head) {`: firma; recibe la cabeza (o `null`) y devuelve la nueva cabeza.
3. `const sentinel = new ListNode(0, head);`: crea el nodo centinela con `val` 0 (irrelevante) y `next` apuntando a la cabeza original.
4. `let prev: ListNode = sentinel;`: `prev` es el nodo anterior al par que se va a intercambiar. Empieza en el centinela.
5. `while (prev.next !== null && prev.next.next !== null) {`: continúa mientras existan dos nodos por delante. Si queda uno solo o ninguno, no hay par y se termina.
6. `const first: ListNode = prev.next;`: primer nodo del par.
7. `const second: ListNode = prev.next.next;`: segundo nodo del par. Es seguro por la condición del `while`.
8. `first.next = second.next;`: el primer nodo apunta a lo que venía después del par (o `null`).
9. `second.next = first;`: el segundo nodo apunta al primero, completando el intercambio interno.
10. `prev.next = second;`: el nodo anterior al par ahora apunta al segundo, que es el nuevo inicio del par.
11. `prev = first;`: avanza `prev` al primer nodo, que ahora está en la segunda posición del par y es el anterior del siguiente par.
12. `}`: fin del bucle.
13. `return sentinel.next;`: la nueva cabeza es el `next` del centinela (el segundo nodo del primer par, o `null` si la lista estaba vacía).

Orden de las líneas 8 a 10: se reapunta `first.next` antes de perder la referencia a `second.next`, y `prev.next` se cambia al final, cuando ya no se necesita el enlace anterior.

## 5. Paso a paso: 1 → 2 → 3 → 4

Notación: `S` = sentinel, `P` = prev, `F` = first, `G` = second.

**Estado inicial**

```
S → 1 → 2 → 3 → 4 → null
P
```

**Iteración 1** (`F = 1`, `G = 2`)

- Línea 8: `1.next = 3`. Ahora `1` salta a `3` y ya no apunta a `2`.
- Línea 9: `2.next = 1`. `2` apunta a `1`.
- Línea 10: `S.next = 2`. El centinela apunta al nuevo inicio del par.

```
S → 2 → 1 → 3 → 4 → null
```

Línea 11: `P = F = 1`.

```
S → 2 → 1 → 3 → 4 → null
            P
```

**Iteración 2** (`F = 3`, `G = 4`). La condición se cumple porque `P.next = 3` y `3.next = 4`.

- Línea 8: `3.next = null`.
- Línea 9: `4.next = 3`.
- Línea 10: `1.next = 4`.

```
S → 2 → 1 → 4 → 3 → null
            P
```

Línea 11: `P = F = 3`.

**Fin del bucle**: `P = 3`, `P.next = null`, la condición `P.next !== null` es falsa.

**Resultado**: `return S.next` devuelve `2`.

```
2 → 1 → 4 → 3 → null
```

## 6. Complejidad

- **Tiempo:** O(n). Cada nodo se visita una vez.
- **Espacio:** O(1). Solo se usan unas pocas referencias (`sentinel`, `prev`, `first`, `second`), sin recursión ni estructuras auxiliares.
