# 1.5.1. Merge K Sorted Linked Lists

**Sección:** Heaps  
**LeetCode:** [#23](https://leetcode.com/problems/merge-k-sorted-linked-lists/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

23. Merge k Sorted Lists
Dificultad: Difícil

Se te da un arreglo de `k` listas enlazadas `lists`, cada una ordenada en orden ascendente.

Combina todas las listas enlazadas en una sola lista ordenada y devuélvela.

Ejemplo 1:
  Input: lists = [[1,4,5],[1,3,4],[2,6]]
  Output: [1,1,2,3,4,4,5,6]
  Explicación: Las listas son 1->4->5, 1->3->4 y 2->6. Combinadas en una sola lista
  ordenada: 1->1->2->3->4->4->5->6

Ejemplo 2:
  Input: lists = []
  Output: []

Ejemplo 3:
  Input: lists = [[]]
  Output: []

Restricciones:
  - k == lists.length
  - 0 <= k <= 10^4
  - 0 <= lists[i].length <= 500
  - -10^4 <= lists[i][j] <= 10^4
  - lists[i] está ordenada en orden ascendente.
  - La suma de lists[i].length no excede 10^4.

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

Min-heap con el primer nodo de cada lista; sacar el menor y agregar su siguiente.

## Complejidad

O(N log k) tiempo, O(k) espacio
