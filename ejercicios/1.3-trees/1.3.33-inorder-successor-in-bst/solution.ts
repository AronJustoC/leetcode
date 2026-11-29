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
 * 285. Inorder Successor in BST
 * LeetCode: https://leetcode.com/problems/inorder-successor-in-bst/
 * Dificultad: Media
 *
 * Dada la raíz `root` de un árbol binario de búsqueda y un nodo `p` del mismo,
 * devuelve el sucesor inorden de ese nodo en el BST. Si el nodo dado no tiene
 * sucesor inorden en el árbol, devuelve null.
 *
 * El sucesor de un nodo `p` es el nodo con la clave más pequeña mayor que `p.val`.
 *
 * Ejemplo 1:
 *   Input: root = [2,1,3], p = 1
 *   Output: 2
 *   Explicación: El sucesor inorden de 1 es 2. Nota que tanto p como el valor
 *   devuelto son de tipo TreeNode.
 *
 * Ejemplo 2:
 *   Input: root = [5,3,6,2,4,null,null,1], p = 6
 *   Output: null
 *   Explicación: No hay sucesor inorden del nodo actual, así que la respuesta es null.
 *
 * Restricciones:
 *   - El número de nodos está en el rango [1, 10^4].
 *   - -10^5 <= Node.val <= 10^5
 *   - Todos los Node.val son únicos.
 */
export function inorderSuccessor(root: TreeNode | null, p: TreeNode | null): TreeNode | null {
  void root;
  void p;
  // TODO: escribe tu solución aquí
  throw new Error('Not implemented');
}
