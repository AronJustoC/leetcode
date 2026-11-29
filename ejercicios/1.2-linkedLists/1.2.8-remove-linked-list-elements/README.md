# 1.2.8. Remove Linked List Elements

**Sección:** Linked List  
**LeetCode:** [#203](https://leetcode.com/problems/remove-linked-list-elements/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

203. Remove Linked List Elements
Dificultad: Fácil

Dada la cabeza `head` de una lista enlazada y un entero `val`, elimina todos los nodos
de la lista que tengan `Node.val == val` y devuelve la nueva cabeza.

Ejemplo 1:
  Input: head = [1,2,6,3,4,5,6], val = 6
  Output: [1,2,3,4,5]

Ejemplo 2:
  Input: head = [], val = 1
  Output: []

Ejemplo 3:
  Input: head = [7,7,7,7], val = 7
  Output: []

Restricciones:
  - El número de nodos está en el rango [0, 10^4].
  - 1 <= Node.val <= 50
  - 0 <= val <= 50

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

Nodo centinela y reenlazar saltando los nodos cuyo valor es igual a val.

## Complejidad

O(n) tiempo, O(1) espacio
