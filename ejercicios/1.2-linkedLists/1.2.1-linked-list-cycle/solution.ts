// ListNode: ../../src/dataStructures/LinkedList.ts
// export class ListNode {
//   val: number;
//   next: ListNode | null;
//
//   constructor(val: number = 0, next: ListNode | null = null) {
//     this.val = val;
//     this.next = next;
//   }
// }
import { ListNode } from "../../../src/dataStructures/LinkedList";

/**
 * 141. Linked List Cycle
 * LeetCode: https://leetcode.com/problems/linked-list-cycle/
 * Dificultad: Fácil
 *
 * Dado `head`, la cabeza de una lista enlazada, determina si la lista tiene un ciclo.
 *
 * Hay un ciclo en una lista enlazada si existe algún nodo que puede ser alcanzado de nuevo
 * siguiendo continuamente el puntero `next`. Internamente, `pos` se usa para denotar el índice
 * del nodo al que se conecta el puntero `next` de la cola. Nota: `pos` no se pasa como parámetro.
 *
 * Devuelve `true` si hay un ciclo en la lista enlazada. En caso contrario, devuelve `false`.
 *
 * Ejemplo 1:
 *   Input: head = [3,2,0,-4], pos = 1
 *   Output: true
 *   Explicación: Hay un ciclo donde la cola se conecta al nodo 1 (0-indexado).
 *
 * Ejemplo 2:
 *   Input: head = [1,2], pos = 0
 *   Output: true
 *   Explicación: Hay un ciclo donde la cola se conecta al nodo 0.
 *
 * Ejemplo 3:
 *   Input: head = [1], pos = -1
 *   Output: false
 *   Explicación: No hay ciclo en la lista enlazada.
 *
 * Restricciones:
 *   - El número de nodos está en el rango [0, 10^4].
 *   - -10^5 <= Node.val <= 10^5
 *   - pos es -1 o un índice válido de la lista.
 *
 * Follow-up: ¿Puedes resolverlo usando memoria O(1) (constante)?
 */

export function hasCycle(head: ListNode | null): boolean {
  let lento = head;
  let rapido = head;

  while (rapido !== null && rapido.next !== null) {
    lento = lento?.next ?? null;
    rapido = rapido.next.next;

    if (lento === rapido) {
      return true;
    }
  }
  return false;
}
