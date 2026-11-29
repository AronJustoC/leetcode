# 1.2.2. Reverse Linked List

**Sección:** Linked List  
**LeetCode:** [https://leetcode.com/problems/reverse-linked-list/](https://leetcode.com/problems/reverse-linked-list/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

Problem: Reverse Linked List (LeetCode #206)

Given the head of a singly linked list, reverse the list, and return the reversed list.

Time Complexity: O(n)
Space Complexity: O(1)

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

Recorrer guardando el siguiente nodo, invertir el puntero next y avanzar prev.

## Complejidad

O(n) tiempo, O(1) espacio
