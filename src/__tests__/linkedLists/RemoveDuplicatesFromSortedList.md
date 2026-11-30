# Remove Duplicates from Sorted List (83)

## 1. Planteamiento y premisa

Dada la cabeza `head` de una lista enlazada **ordenada ascendentemente**, eliminar los nodos duplicados para que cada valor aparezca una sola vez. Devolver la lista resultante.

Premisa clave: al estar ordenada, los valores iguales son **consecutivos**. Basta con comparar cada nodo con su siguiente.

- Entrada: `head` puede ser `null` (0 nodos, rango [0, 300]).
- Valores en [-100, 100].

## 2. Enfoque

Un solo recorrido con un puntero `current`:

- Si `current.val === current.next.val`, el siguiente es duplicado: se reenlaza `current.next` para saltarlo. `current` no se mueve.
- Si no, `current` avanza al siguiente nodo.

Se modifica la lista en sitio, sin estructuras auxiliares.

## 3. Código de referencia

```ts
import { ListNode } from '../../../src/dataStructures/LinkedList';

export function deleteDuplicates(head: ListNode | null): ListNode | null {
  let current = head;

  while (current !== null && current.next !== null) {
    if (current.val === current.next.val) {
      current.next = current.next.next;
    } else {
      current = current.next;
    }
  }

  return head;
}
```

## 4. Explicación línea por línea

1. `import { ListNode } ...`: importa la clase del nodo `{ val, next }`.
2. `export function deleteDuplicates(head) {`: firma pedida por el ejercicio. Recibe la cabeza y devuelve la cabeza (la lista modificada).
3. `let current = head;`: puntero de recorrido, empieza en la cabeza. Si `head` es `null`, `current` también.
4. `while (current !== null && current.next !== null) {`: se necesita un nodo actual y un nodo siguiente. Si `current` es `null` o es el último nodo, no hay pares que comparar y el bucle termina.
5. `if (current.val === current.next.val) {`: el siguiente nodo tiene el mismo valor, por lo tanto es duplicado (válido porque la lista está ordenada).
6. `current.next = current.next.next;`: reenlaza el puntero para saltar el duplicado. El nodo duplicado queda fuera de la cadena y lo recoge el recolector de basura. `current` no cambia, porque el nuevo `current.next` podría ser también duplicado.
7. `} else {`: el valor siguiente es distinto.
8. `current = current.next;`: avanza al siguiente nodo, que ya es único respecto al anterior.
9. `return head;`: la cabeza nunca cambia, porque el primer nodo nunca se elimina. Devolverla da la lista ya depurada.

## 5. Paso a paso: 1 → 1 → 2 → 3 → 3

Estado inicial (`n1..n5` son los nodos):

```
n1(1) → n2(1) → n3(2) → n4(3) → n5(3) → null
current = n1
```

| Paso | `current` | `current.next` | Comparación | Acción | Estado de la lista |
|---|---|---|---|---|---|
| 1 | n1 (1) | n2 (1) | 1 === 1 | `n1.next = n2.next` (n3). `current` se queda en n1 | `n1(1) → n3(2) → n4(3) → n5(3) → null` |
| 2 | n1 (1) | n3 (2) | 1 !== 2 | `current = n3` | sin cambios, `current = n3` |
| 3 | n3 (2) | n4 (3) | 2 !== 3 | `current = n4` | sin cambios, `current = n4` |
| 4 | n4 (3) | n5 (3) | 3 === 3 | `n4.next = n5.next` (null). `current` se queda en n4 | `n1(1) → n3(2) → n4(3) → null` |
| 5 | n4 (3) | null | `current.next === null` | El bucle termina | — |

Resultado: `1 → 2 → 3 → null`. Se devuelve `head` (n1).

## 6. Complejidad

- **Tiempo:** O(n). Cada nodo se visita como máximo una vez como `current`, y cada reenlace es O(1).
- **Espacio:** O(1). Solo se usan los punteros `current` y el de entrada; no hay estructuras auxiliares ni recursión.
