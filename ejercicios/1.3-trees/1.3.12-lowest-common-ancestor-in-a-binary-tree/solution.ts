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
 * 236. Lowest Common Ancestor of a Binary Tree
 * LeetCode: https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/
 * Dificultad: Media
 *
 * Dado un árbol binario, encuentra el ancestro común más bajo (LCA) de dos
 * nodos dados del árbol.
 *
 * Según la definición de LCA en Wikipedia: "El ancestro común más bajo se
 * define entre dos nodos p y q como el nodo más bajo en T que tiene a p y a q
 * como descendientes (donde permitimos que un nodo sea descendiente de sí mismo)".
 *
 * Ejemplo 1:
 *   Input: root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1
 *   Output: 3
 *   Explicación: El LCA de los nodos 5 y 1 es 3.
 *
 * Ejemplo 2:
 *   Input: root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4
 *   Output: 5
 *   Explicación: El LCA de los nodos 5 y 4 es 5, ya que un nodo puede ser
 *   descendiente de sí mismo.
 *
 * Ejemplo 3:
 *   Input: root = [1,2], p = 1, q = 2
 *   Output: 1
 *
 * Restricciones:
 *   - El número de nodos está en el rango [2, 10^5].
 *   - -10^9 <= Node.val <= 10^9
 *   - Todos los Node.val son únicos.
 *   - p != q
 *   - p y q existen en el árbol.
 */
export function lowestCommonAncestor(
  root: TreeNode | null,
  p: TreeNode | null,
  q: TreeNode | null,
): TreeNode | null {
  void root;
  void p;
  void q;
  // TODO: escribe tu solución aquí
  throw new Error('Not implemented');
}
