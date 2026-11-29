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
 * 230. Kth Smallest Element in a BST
 * LeetCode: https://leetcode.com/problems/kth-smallest-element-in-a-bst/
 * Dificultad: Media
 *
 * Dada la raíz `root` de un árbol binario de búsqueda y un entero `k`,
 * devuelve el k-ésimo valor más pequeño (indexado desde 1) de todos los
 * valores de los nodos del árbol.
 *
 * Ejemplo 1:
 *   Input: root = [3,1,4,null,2], k = 1
 *   Output: 1
 *
 * Ejemplo 2:
 *   Input: root = [5,3,6,2,4,null,null,1], k = 3
 *   Output: 3
 *
 * Restricciones:
 *   - El número de nodos del árbol es n.
 *   - 1 <= k <= n <= 10^4
 *   - 0 <= Node.val <= 10^4
 *
 * Follow-up: Si el BST se modifica con frecuencia (operaciones de inserción y
 * borrado) y necesitas encontrar el k-ésimo más pequeño con frecuencia,
 * ¿cómo optimizarías?
 */
export function kthSmallest(root: TreeNode | null, k: number): number {
  void root;
  void k;
  // TODO: escribe tu solución aquí
  throw new Error('Not implemented');
}
