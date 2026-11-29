# 1.2.1. Linked List Cycle

**Sección:** Linked List  
**LeetCode:** [#141](https://leetcode.com/problems/linked-list-cycle/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

141. Linked List Cycle
Dificultad: Fácil

Dado `head`, la cabeza de una lista enlazada, determina si la lista tiene un ciclo.

Hay un ciclo en una lista enlazada si existe algún nodo que puede ser alcanzado de nuevo
siguiendo continuamente el puntero `next`. Internamente, `pos` se usa para denotar el índice
del nodo al que se conecta el puntero `next` de la cola. Nota: `pos` no se pasa como parámetro.

Devuelve `true` si hay un ciclo en la lista enlazada. En caso contrario, devuelve `false`.

Ejemplo 1:
  Input: head = [3,2,0,-4], pos = 1
  Output: true
  Explicación: Hay un ciclo donde la cola se conecta al nodo 1 (0-indexado).

Ejemplo 2:
  Input: head = [1,2], pos = 0
  Output: true
  Explicación: Hay un ciclo donde la cola se conecta al nodo 0.

Ejemplo 3:
  Input: head = [1], pos = -1
  Output: false
  Explicación: No hay ciclo en la lista enlazada.

Restricciones:
  - El número de nodos está en el rango [0, 10^4].
  - -10^5 <= Node.val <= 10^5
  - pos es -1 o un índice válido de la lista.

Follow-up: ¿Puedes resolverlo usando memoria O(1) (constante)?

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

Dos punteros: lento (1 paso) y rápido (2 pasos). Si hay ciclo, el rápido alcanza al lento; si el rápido llega a null, no hay ciclo.

## Complejidad

O(n) tiempo, O(1) espacio
