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
 * 144. Binary Tree Preorder Traversal
 * LeetCode: https://leetcode.com/problems/binary-tree-preorder-traversal/
 * Dificultad: Fácil
 *
 * Dada la raíz `root` de un árbol binario, devuelve el recorrido en preorden
 * (raíz, izquierda, derecha) de los valores de sus nodos.
 *
 * Ejemplo 1:
 *   Input: root = [1,null,2,3]
 *   Output: [1,2,3]
 *
 * Ejemplo 2:
 *   Input: root = []
 *   Output: []
 *
 * Ejemplo 3:
 *   Input: root = [1]
 *   Output: [1]
 *
 * Ejemplo 4:
 *   Input: root = [1,2,3,4,5,null,8,null,null,6,7,9]
 *   Output: [1,2,4,5,6,7,3,8,9]
 *
 * Restricciones:
 *   - El número de nodos está en el rango [0, 100].
 *   - -100 <= Node.val <= 100
 *
 * Follow-up: La solución recursiva es trivial, ¿puedes hacerlo de forma iterativa?
 */
export function preorderTraversal(root: TreeNode | null): number[] {
  void root;
  // TODO: escribe tu solución aquí
  throw new Error('Not implemented');
}
