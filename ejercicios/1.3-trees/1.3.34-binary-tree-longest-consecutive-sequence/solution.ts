// TreeNode: ../../src/dataStructures/TreeNode.ts
// export class TreeNode {
//   val: number;
//   left: TreeNode | null;
//   right: TreeNode | null;
//
//   constructor(val: number = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
//     this.val = val;
//     this.left = left;
//     this.right = right;
//   }
// }
import { TreeNode } from '../../../src/dataStructures/TreeNode';

/**
 * 298. Binary Tree Longest Consecutive Sequence
 * LeetCode: https://leetcode.com/problems/binary-tree-longest-consecutive-sequence/
 * Dificultad: Media
 *
 * Dada la raíz `root` de un árbol binario, devuelve la longitud del camino de
 * secuencia consecutiva más largo.
 *
 * Un camino de secuencia consecutiva es un camino donde los valores aumentan
 * en uno a lo largo del camino. Nota que el camino puede empezar en cualquier
 * nodo del árbol, y no puedes ir de un nodo a su padre en el camino (solo de
 * padre a hijo).
 *
 * Ejemplo 1:
 *   Input: root = [1,null,3,2,4,null,null,null,5]
 *   Output: 3
 *   Explicación: El camino de secuencia consecutiva más largo es 3-4-5, así
 *   que devuelve 3.
 *
 * Ejemplo 2:
 *   Input: root = [2,null,3,2,null,1]
 *   Output: 2
 *   Explicación: El camino más largo es 2-3, no 3-2-1, así que devuelve 2.
 *
 * Restricciones:
 *   - El número de nodos está en el rango [1, 3 * 10^4].
 *   - -3 * 10^4 <= Node.val <= 3 * 10^4
 */
export function longestConsecutive(root: TreeNode | null): number {
  void root;
  // TODO: escribe tu solución aquí
  throw new Error('Not implemented');
}
