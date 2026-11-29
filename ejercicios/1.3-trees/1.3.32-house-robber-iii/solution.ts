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
 * 337. House Robber III
 * LeetCode: https://leetcode.com/problems/house-robber-iii/
 * Dificultad: Media
 *
 * El ladrón ha encontrado un nuevo lugar para robar. Solo hay una entrada a
 * esta zona, llamada `root`.
 *
 * Además de la raíz, cada casa tiene una y solo una casa padre. Tras un
 * recorrido, el astuto ladrón se dio cuenta de que todas las casas de este
 * lugar forman un árbol binario. La policía será alertada automáticamente si
 * dos casas directamente conectadas son robadas la misma noche.
 *
 * Dada la raíz `root` del árbol binario, devuelve la cantidad máxima de dinero
 * que el ladrón puede robar sin alertar a la policía.
 *
 * Ejemplo 1:
 *   Input: root = [3,2,3,null,3,null,1]
 *   Output: 7
 *   Explicación: Cantidad máxima = 3 + 3 + 1 = 7.
 *
 * Ejemplo 2:
 *   Input: root = [3,4,5,1,3,null,1]
 *   Output: 9
 *   Explicación: Cantidad máxima = 4 + 5 = 9.
 *
 * Restricciones:
 *   - El número de nodos está en el rango [1, 10^4].
 *   - 0 <= Node.val <= 10^4
 */
export function rob(root: TreeNode | null): number {
  void root;
  // TODO: escribe tu solución aquí
  throw new Error('Not implemented');
}
