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
 * 100. Same Tree
 * LeetCode: https://leetcode.com/problems/same-tree/
 * Dificultad: Fácil
 *
 * Dadas las raíces `p` y `q` de dos árboles binarios, escribe una función que
 * compruebe si son iguales. Dos árboles son iguales si son estructuralmente
 * idénticos y los nodos tienen el mismo valor.
 *
 * Ejemplo 1:
 *   Input: p = [1,2,3], q = [1,2,3]
 *   Output: true
 *
 * Ejemplo 2:
 *   Input: p = [1,2], q = [1,null,2]
 *   Output: false
 *
 * Ejemplo 3:
 *   Input: p = [1,2,1], q = [1,1,2]
 *   Output: false
 *
 * Restricciones:
 *   - El número de nodos en ambos árboles está en el rango [0, 100].
 *   - -10^4 <= Node.val <= 10^4
 */
export function isSameTree(p: TreeNode | null, q: TreeNode | null): boolean {
  void p;
  void q;
  // TODO: escribe tu solución aquí
  throw new Error('Not implemented');
}
