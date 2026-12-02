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
 * 21. Merge Two Sorted Lists
 * LeetCode: https://leetcode.com/problems/merge-two-sorted-lists/
 * Dificultad: Fácil
 *
 * Se te dan las cabezas de dos listas enlazadas ordenadas `list1` y `list2`.
 *
 * Combina las dos listas en una sola lista ordenada. La lista debe formarse empalmando
 * los nodos de las dos primeras listas.
 *
 * Devuelve la cabeza de la lista enlazada combinada.
 *
 * Ejemplo 1:
 *   Input: list1 = [1,2,4], list2 = [1,3,4]
 *   Output: [1,1,2,3,4,4]
 *
 * Ejemplo 2:
 *   Input: list1 = [], list2 = []
 *   Output: []
 *
 * Ejemplo 3:
 *   Input: list1 = [], list2 = [0]
 *   Output: [0]
 *
 * Restricciones:
 *   - El número de nodos en ambas listas está en el rango [0, 50].
 *   - -100 <= Node.val <= 100
 *   - Tanto list1 como list2 están ordenadas en orden no decreciente.
 */
export function mergeTwoLists(
  list1: ListNode | null,
  list2: ListNode | null,
): ListNode | null {
  const dummy = new ListNode();
  let tail = dummy;
  while (list1 && list2) {
    if (list1.val <= list2.val) {
      tail.next = list1;
      tail = list1;
      list1 = list1.next;
    } else {
      tail.next = list2;
      tail = list2;
      list2 = list2.next;
    }
  }
  tail.next = list1 ?? list2;
  return dummy.next;
}
