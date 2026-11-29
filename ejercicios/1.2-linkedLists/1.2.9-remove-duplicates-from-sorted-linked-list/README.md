# 1.2.9. Remove Duplicates from Sorted Linked List

**Sección:** Linked List  
**LeetCode:** [#83](https://leetcode.com/problems/remove-duplicates-from-sorted-linked-list/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

83. Remove Duplicates from Sorted List
Dificultad: Fácil

Dada la cabeza `head` de una lista enlazada ordenada, elimina todos los duplicados de
forma que cada elemento aparezca solo una vez. Devuelve la lista enlazada también ordenada.

Ejemplo 1:
  Input: head = [1,1,2]
  Output: [1,2]

Ejemplo 2:
  Input: head = [1,1,2,3,3]
  Output: [1,2,3]

Restricciones:
  - El número de nodos está en el rango [0, 300].
  - -100 <= Node.val <= 100
  - Se garantiza que la lista está ordenada en orden ascendente.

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

La lista está ordenada, así que los duplicados son consecutivos: si current.val == next.val, saltar next.

## Complejidad

O(n) tiempo, O(1) espacio
