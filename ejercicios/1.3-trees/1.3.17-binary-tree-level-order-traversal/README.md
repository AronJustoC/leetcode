# 1.3.17. Binary Tree Level Order Traversal

**Sección:** Trees  
**LeetCode:** [#102](https://leetcode.com/problems/binary-tree-level-order-traversal/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

102. Binary Tree Level Order Traversal
Dificultad: Media

Dada la raíz `root` de un árbol binario, devuelve el recorrido por niveles
de los valores de sus nodos (de izquierda a derecha, nivel por nivel).

Ejemplo 1:
  Input: root = [3,9,20,null,null,15,7]
  Output: [[3],[9,20],[15,7]]

Ejemplo 2:
  Input: root = [1]
  Output: [[1]]

Ejemplo 3:
  Input: root = []
  Output: []

Restricciones:
  - El número de nodos está en el rango [0, 2000].
  - -1000 <= Node.val <= 1000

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

BFS con cola procesando por niveles: el tamaño de la cola se fija al inicio de cada nivel.

## Complejidad

O(n) tiempo, O(n) espacio
