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
 * 173. Binary Search Tree Iterator
 * LeetCode: https://leetcode.com/problems/binary-search-tree-iterator/
 * Dificultad: Media
 *
 * Implementa la clase `BSTIterator`, que representa un iterador sobre el
 * recorrido inorden de un árbol binario de búsqueda (BST):
 *   - `BSTIterator(TreeNode root)` inicializa el objeto. El puntero se inicializa
 *     en un número inexistente menor que cualquier elemento del BST.
 *   - `boolean hasNext()` devuelve true si existe un número a la derecha del puntero.
 *   - `int next()` mueve el puntero a la derecha y devuelve el número en esa posición.
 *
 * Puedes asumir que `next()` siempre será válido (habrá un siguiente número).
 *
 * Ejemplo 1:
 *   Input:
 *     ["BSTIterator", "next", "next", "hasNext", "next", "hasNext", "next", "hasNext", "next", "hasNext"]
 *     [[[7, 3, 15, null, null, 9, 20]], [], [], [], [], [], [], [], [], []]
 *   Output:
 *     [null, 3, 7, true, 9, true, 15, true, 20, false]
 *
 * Restricciones:
 *   - El número de nodos está en el rango [1, 10^5].
 *   - 0 <= Node.val <= 10^6
 *   - Como máximo 10^5 llamadas a hasNext y next.
 *
 * Follow-up: ¿Puedes implementar next() y hasNext() en O(1) amortizado y usar
 * memoria O(h), donde h es la altura del árbol?
 */
export class BSTIterator {
  constructor(root: TreeNode | null) {
    void root;
    // TODO: escribe tu solución aquí
  }

  next(): number {
    // TODO: escribe tu solución aquí
    throw new Error('Not implemented');
  }

  hasNext(): boolean {
    // TODO: escribe tu solución aquí
    throw new Error('Not implemented');
  }
}
