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
 * 129. Sum Root to Leaf Numbers
 * LeetCode: https://leetcode.com/problems/sum-root-to-leaf-numbers/
 * Dificultad: Media
 *
 * Se te da la raíz `root` de un árbol binario que contiene solo dígitos del
 * 0 al 9. Cada camino raíz-hoja representa un número. Por ejemplo, el camino
 * 1 -> 2 -> 3 representa el número 123.
 *
 * Devuelve la suma total de todos los números raíz-hoja. Los casos de prueba
 * están generados para que la respuesta quepa en un entero de 32 bits.
 *
 * Una hoja es un nodo sin hijos.
 *
 * Ejemplo 1:
 *   Input: root = [1,2,3]
 *   Output: 25
 *   Explicación: El camino 1->2 representa 12 y 1->3 representa 13.
 *   Suma = 12 + 13 = 25.
 *
 * Ejemplo 2:
 *   Input: root = [4,9,0,5,1]
 *   Output: 1026
 *   Explicación: 4->9->5 = 495, 4->9->1 = 491, 4->0 = 40.
 *   Suma = 495 + 491 + 40 = 1026.
 *
 * Restricciones:
 *   - El número de nodos está en el rango [1, 1000].
 *   - 0 <= Node.val <= 9
 *   - La profundidad del árbol no excede 10.
 */
export function sumNumbers(root: TreeNode | null): number {
  void root;
  // TODO: escribe tu solución aquí
  throw new Error('Not implemented');
}
