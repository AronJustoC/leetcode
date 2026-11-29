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
import { ListNode } from '../../../src/dataStructures/LinkedList';

/**
 * 203. Remove Linked List Elements
 * LeetCode: https://leetcode.com/problems/remove-linked-list-elements/
 * Dificultad: Fácil
 *
 * Dada la cabeza `head` de una lista enlazada y un entero `val`, elimina todos los nodos
 * de la lista que tengan `Node.val == val` y devuelve la nueva cabeza.
 *
 * Ejemplo 1:
 *   Input: head = [1,2,6,3,4,5,6], val = 6
 *   Output: [1,2,3,4,5]
 *
 * Ejemplo 2:
 *   Input: head = [], val = 1
 *   Output: []
 *
 * Ejemplo 3:
 *   Input: head = [7,7,7,7], val = 7
 *   Output: []
 *
 * Restricciones:
 *   - El número de nodos está en el rango [0, 10^4].
 *   - 1 <= Node.val <= 50
 *   - 0 <= val <= 50
 */
export function removeElements(head: ListNode | null, val: number): ListNode | null {
  void head;
  void val;
  // TODO: escribe tu solución aquí
  throw new Error('Not implemented');
}
