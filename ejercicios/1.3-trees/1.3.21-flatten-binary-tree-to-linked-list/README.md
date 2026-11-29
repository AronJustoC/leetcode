# 1.3.21. Flatten Binary Tree to Linked List

**Sección:** Trees  
**LeetCode:** [#114](https://leetcode.com/problems/flatten-binary-tree-to-linked-list/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

114. Flatten Binary Tree to Linked List
Dificultad: Media

Dada la raíz `root` de un árbol binario, aplánalo en una "lista enlazada":
  - La "lista enlazada" debe usar la misma clase TreeNode, donde el puntero
    `right` apunta al siguiente nodo de la lista y el puntero `left` es
    siempre null.
  - La "lista enlazada" debe estar en el mismo orden que un recorrido en
    preorden del árbol binario.

No devuelvas nada; modifica `root` in-place.

Ejemplo 1:
  Input: root = [1,2,5,3,4,null,6]
  Output: [1,null,2,null,3,null,4,null,5,null,6]

Ejemplo 2:
  Input: root = []
  Output: []

Ejemplo 3:
  Input: root = [0]
  Output: [0]

Restricciones:
  - El número de nodos está en el rango [0, 2000].
  - -100 <= Node.val <= 100

Follow-up: ¿Puedes aplanar el árbol in-place (con O(1) de espacio extra)?

## Estructuras y funciones usadas

- `TreeNode`: [../../src/dataStructures/TreeNode.ts](../../../src/dataStructures/TreeNode.ts)

```ts
export class TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;

  constructor(val: number = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}
```


## Enfoque

Para cada nodo, mover el subárbol izquierdo a la derecha y poner la derecha original al final de ese subárbol.

## Complejidad

O(n) tiempo, O(1) espacio
