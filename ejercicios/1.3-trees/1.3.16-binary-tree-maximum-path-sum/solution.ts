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
 * 124. Binary Tree Maximum Path Sum
 * LeetCode: https://leetcode.com/problems/binary-tree-maximum-path-sum/
 * Dificultad: Difícil
 *
 * Un camino en un árbol binario es una secuencia de nodos donde cada par de
 * nodos adyacentes en la secuencia tiene una arista que los conecta. Un nodo
 * puede aparecer en la secuencia como máximo una vez. El camino no necesita
 * pasar por la raíz.
 *
 * La suma de un camino es la suma de los valores de sus nodos.
 *
 * Dada la raíz `root` de un árbol binario, devuelve la máxima suma de
 * cualquier camino no vacío.
 *
 * Ejemplo 1:
 *   Input: root = [1,2,3]
 *   Output: 6
 *   Explicación: El camino óptimo es 2 -> 1 -> 3 con suma 2 + 1 + 3 = 6.
 *
 * Ejemplo 2:
 *   Input: root = [-10,9,20,null,null,15,7]
 *   Output: 42
 *   Explicación: El camino óptimo es 15 -> 20 -> 7 con suma 15 + 20 + 7 = 42.
 *
 * Restricciones:
 *   - El número de nodos está en el rango [1, 3 * 10^4].
 *   - -1000 <= Node.val <= 1000
 */
export function maxPathSum(root: TreeNode | null): number {
  void root;
  // TODO: escribe tu solución aquí
  throw new Error('Not implemented');
}
