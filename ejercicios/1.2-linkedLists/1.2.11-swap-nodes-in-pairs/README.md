# 1.2.11. Swap Nodes in Pairs

**Sección:** Linked List  
**LeetCode:** [#24](https://leetcode.com/problems/swap-nodes-in-pairs/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

24. Swap Nodes in Pairs
Dificultad: Media

Dada una lista enlazada, intercambia cada dos nodos adyacentes y devuelve su cabeza.
Debes resolver el problema sin modificar los valores de los nodos (es decir, solo se
pueden cambiar los propios nodos).

Ejemplo 1:
  Input: head = [1,2,3,4]
  Output: [2,1,4,3]

Ejemplo 2:
  Input: head = []
  Output: []

Ejemplo 3:
  Input: head = [1]
  Output: [1]

Ejemplo 4:
  Input: head = [1,2,3]
  Output: [2,1,3]

Restricciones:
  - El número de nodos está en el rango [0, 100].
  - 0 <= Node.val <= 100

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

Intercambiar pares reapuntando la cadena con un centinela, de forma iterativa o recursiva.

## Complejidad

O(n) tiempo, O(1) espacio iterativo
