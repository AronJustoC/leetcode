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
 * 98. Validate Binary Search Tree
 * LeetCode: https://leetcode.com/problems/validate-binary-search-tree/
 * Dificultad: Media
 *
 * Dada la raíz `root` de un árbol binario, determina si es un árbol binario
 * de búsqueda (BST) válido.
 *
 * Un BST válido se define así:
 *   - El subárbol izquierdo de un nodo contiene solo nodos con claves
 *     estrictamente menores que la clave del nodo.
 *   - El subárbol derecho de un nodo contiene solo nodos con claves
 *     estrictamente mayores que la clave del nodo.
 *   - Ambos subárboles, izquierdo y derecho, también deben ser BSTs.
 *
 * Ejemplo 1:
 *   Input: root = [2,1,3]
 *   Output: true
 *
 * Ejemplo 2:
 *   Input: root = [5,1,4,null,null,3,6]
 *   Output: false
 *   Explicación: El valor de la raíz es 5 pero su hijo derecho es 4.
 *
 * Restricciones:
 *   - El número de nodos está en el rango [1, 10^4].
 *   - -2^31 <= Node.val <= 2^31 - 1
 */
export function isValidBST(root: TreeNode | null): boolean {
  void root;
  // TODO: escribe tu solución aquí
  throw new Error('Not implemented');
}
