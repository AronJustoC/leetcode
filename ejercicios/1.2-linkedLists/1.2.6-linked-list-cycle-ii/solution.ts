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
 * 142. Linked List Cycle II
 * LeetCode: https://leetcode.com/problems/linked-list-cycle-ii/
 * Dificultad: Media
 *
 * Dada la cabeza de una lista enlazada, devuelve el nodo donde comienza el ciclo.
 * Si no hay ciclo, devuelve `null`.
 *
 * Hay un ciclo si existe algún nodo que puede ser alcanzado de nuevo siguiendo continuamente
 * el puntero `next`. Internamente, `pos` denota el índice del nodo al que se conecta la cola
 * (0-indexado); es -1 si no hay ciclo. `pos` no se pasa como parámetro.
 *
 * No modifiques la lista enlazada.
 *
 * Ejemplo 1:
 *   Input: head = [3,2,0,-4], pos = 1
 *   Output: tail connects to node index 1
 *   Explicación: Hay un ciclo donde la cola se conecta al segundo nodo.
 *
 * Ejemplo 2:
 *   Input: head = [1,2], pos = 0
 *   Output: tail connects to node index 0
 *   Explicación: Hay un ciclo donde la cola se conecta al primer nodo.
 *
 * Ejemplo 3:
 *   Input: head = [1], pos = -1
 *   Output: no cycle
 *   Explicación: No hay ciclo en la lista enlazada.
 *
 * Restricciones:
 *   - El número de nodos está en el rango [0, 10^4].
 *   - -10^5 <= Node.val <= 10^5
 *   - pos es -1 o un índice válido de la lista.
 *
 * Follow-up: ¿Puedes resolverlo usando memoria O(1) (constante)?
 */
export function detectCycle(head: ListNode | null): ListNode | null {
  void head;
  // TODO: escribe tu solución aquí
  throw new Error('Not implemented');
}
