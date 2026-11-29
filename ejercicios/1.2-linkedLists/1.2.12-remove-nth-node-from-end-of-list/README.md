# 1.2.12. Remove Nth node from End of List

**Sección:** Linked List  
**LeetCode:** [#19](https://leetcode.com/problems/remove-nth-node-from-end-of-list/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

19. Remove Nth Node From End of List
Dificultad: Media

Dada la cabeza `head` de una lista enlazada, elimina el n-ésimo nodo contando desde el
final de la lista y devuelve su cabeza.

Ejemplo 1:
  Input: head = [1,2,3,4,5], n = 2
  Output: [1,2,3,5]
  Explicación: Tras eliminar el segundo nodo desde el final, la lista queda 1->2->3->5.

Ejemplo 2:
  Input: head = [1], n = 1
  Output: []

Ejemplo 3:
  Input: head = [1,2], n = 1
  Output: [1]

Restricciones:
  - El número de nodos de la lista es sz.
  - 1 <= sz <= 30
  - 0 <= Node.val <= 100
  - 1 <= n <= sz

Follow-up: ¿Puedes hacerlo en una sola pasada?

## Estructuras y funciones usadas

- `ListNode`: [../../src/dataStructures/LinkedList.ts](../../../src/dataStructures/LinkedList.ts)

```ts
export class ListNode {
  val: number;
  next: ListNode | null;

  constructor(val: number = 0, next: ListNode | null = null) {
    this.val = val;
    this.next = next;
  }
}
```


## Enfoque

Dos punteros separados n+1 posiciones; cuando el rápido llega al final, el lento está justo antes del nodo a eliminar.

## Complejidad

O(n) tiempo, O(1) espacio
