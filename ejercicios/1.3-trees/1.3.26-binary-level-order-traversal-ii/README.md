# 1.3.26. Binary Level Order Traversal II

**Sección:** Trees  
**LeetCode:** [#107](https://leetcode.com/problems/binary-tree-level-order-traversal-ii/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

107. Binary Tree Level Order Traversal II
Dificultad: Media

Dada la raíz `root` de un árbol binario, devuelve el recorrido por niveles
de abajo hacia arriba de los valores de sus nodos (de izquierda a derecha,
nivel por nivel, desde la hoja hasta la raíz).

Ejemplo 1:
  Input: root = [3,9,20,null,null,15,7]
  Output: [[15,7],[9,20],[3]]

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

Igual que el recorrido por niveles normal y al final invertir la lista de niveles.

## Complejidad

O(n) tiempo, O(n) espacio
