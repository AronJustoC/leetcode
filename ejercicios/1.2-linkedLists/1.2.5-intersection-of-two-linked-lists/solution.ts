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
 * 160. Intersection of Two Linked Lists
 * LeetCode: https://leetcode.com/problems/intersection-of-two-linked-lists/
 * Dificultad: Fácil
 *
 * Dadas las cabezas de dos listas enlazadas simples `headA` y `headB`, devuelve el nodo en
 * el que las dos listas se intersectan. Si las dos listas no se intersectan, devuelve `null`.
 *
 * Se garantiza que no hay ciclos en toda la estructura enlazada.
 * Ten en cuenta que las listas deben conservar su estructura original tras devolver el resultado.
 *
 * (Juez interno: intersectVal es el valor del nodo de intersección, skipA/skipB el número de
 * nodos a saltar en A/B para llegar a él. Solo se pasan headA y headB a tu función.)
 *
 * Ejemplo 1:
 *   Input: intersectVal = 8, listA = [4,1,8,4,5], listB = [5,6,1,8,4,5], skipA = 2, skipB = 3
 *   Output: Intersected at '8'
 *   Explicación: El valor del nodo intersectado es 8. Desde la cabeza de A hay 2 nodos antes
 *   de él; desde la cabeza de B hay 3. Nota: los nodos con valor 1 no son el mismo nodo.
 *
 * Ejemplo 2:
 *   Input: intersectVal = 2, listA = [1,9,1,2,4], listB = [3,2,4], skipA = 3, skipB = 1
 *   Output: Intersected at '2'
 *
 * Ejemplo 3:
 *   Input: intersectVal = 0, listA = [2,6,4], listB = [1,5], skipA = 3, skipB = 2
 *   Output: No intersection
 *   Explicación: Las listas no se intersectan, así que se devuelve null.
 *
 * Restricciones:
 *   - El número de nodos de listA es m y de listB es n.
 *   - 1 <= m, n <= 3 * 10^4
 *   - 1 <= Node.val <= 10^5
 *   - 0 <= skipA <= m, 0 <= skipB <= n
 *   - intersectVal es 0 si no hay intersección; si la hay, intersectVal == listA[skipA] == listB[skipB].
 *
 * Follow-up: ¿Puedes escribir una solución que corra en tiempo O(m + n) y use solo memoria O(1)?
 */
export function getIntersectionNode(headA: ListNode | null, headB: ListNode | null): ListNode | null {
  void headA;
  void headB;
  // TODO: escribe tu solución aquí
  throw new Error('Not implemented');
}
