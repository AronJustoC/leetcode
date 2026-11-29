# 1.3.31. Binary Tree Zigzag Level Order Traversal

**Sección:** Trees  
**LeetCode:** [#103](https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

103. Binary Tree Zigzag Level Order Traversal
Dificultad: Media

Dada la raíz `root` de un árbol binario, devuelve el recorrido por niveles
en zigzag de los valores de sus nodos (es decir, de izquierda a derecha,
luego de derecha a izquierda en el siguiente nivel, y así alternando).

Ejemplo 1:
  Input: root = [3,9,20,null,null,15,7]
  Output: [[3],[20,9],[15,7]]

Ejemplo 2:
  Input: root = [1]
  Output: [[1]]

Ejemplo 3:
  Input: root = []
  Output: []

Restricciones:
  - El número de nodos está en el rango [0, 2000].
  - -100 <= Node.val <= 100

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

BFS por niveles; en los niveles impares se invierte el orden de cada nivel.

## Complejidad

O(n) tiempo, O(n) espacio
