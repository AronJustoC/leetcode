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
 * 113. Path Sum II
 * LeetCode: https://leetcode.com/problems/path-sum-ii/
 * Dificultad: Media
 *
 * Dada la raíz `root` de un árbol binario y un entero `targetSum`, devuelve
 * todos los caminos raíz-hoja donde la suma de los valores de los nodos del
 * camino es igual a `targetSum`. Cada camino se devuelve como una lista de los
 * valores de los nodos, no como referencias a nodos.
 *
 * Un camino raíz-hoja empieza en la raíz y termina en cualquier hoja.
 * Una hoja es un nodo sin hijos.
 *
 * Ejemplo 1:
 *   Input: root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22
 *   Output: [[5,4,11,2],[5,8,4,5]]
 *   Explicación: Hay dos caminos cuya suma es 22:
 *     5 + 4 + 11 + 2 = 22
 *     5 + 8 + 4 + 5 = 22
 *
 * Ejemplo 2:
 *   Input: root = [1,2,3], targetSum = 5
 *   Output: []
 *
 * Ejemplo 3:
 *   Input: root = [1,2], targetSum = 0
 *   Output: []
 *
 * Restricciones:
 *   - El número de nodos está en el rango [0, 5000].
 *   - -1000 <= Node.val <= 1000
 *   - -1000 <= targetSum <= 1000
 */
export function pathSum(root: TreeNode | null, targetSum: number): number[][] {
  void root;
  void targetSum;
  // TODO: escribe tu solución aquí
  throw new Error('Not implemented');
}
