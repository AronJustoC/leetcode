# 1.2.7. Palindrome Linked List

**Sección:** Linked List  
**LeetCode:** [#234](https://leetcode.com/problems/palindrome-linked-list/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

234. Palindrome Linked List
Dificultad: Fácil

Dada la cabeza `head` de una lista enlazada simple, devuelve `true` si es un palíndromo
o `false` en caso contrario.

Ejemplo 1:
  Input: head = [1,2,2,1]
  Output: true

Ejemplo 2:
  Input: head = [1,2]
  Output: false

Restricciones:
  - El número de nodos está en el rango [1, 10^5].
  - 0 <= Node.val <= 9

Follow-up: ¿Puedes hacerlo en tiempo O(n) y espacio O(1)?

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

Encontrar la mitad con slow/fast, invertir la segunda mitad y comparar ambas partes.

## Complejidad

O(n) tiempo, O(1) espacio
