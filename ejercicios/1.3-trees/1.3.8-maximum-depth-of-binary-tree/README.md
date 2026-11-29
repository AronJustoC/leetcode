# 1.3.8. Maximum Depth of Binary Tree

**Sección:** Trees  
**LeetCode:** [#104](https://leetcode.com/problems/maximum-depth-of-binary-tree/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

104. Maximum Depth of Binary Tree
Dificultad: Fácil

Dada la raíz `root` de un árbol binario, devuelve su profundidad máxima.
La profundidad máxima es el número de nodos a lo largo del camino más largo
desde la raíz hasta la hoja más lejana.

Ejemplo 1:
  Input: root = [3,9,20,null,null,15,7]
  Output: 3

Ejemplo 2:
  Input: root = [1,null,2]
  Output: 2

Restricciones:
  - El número de nodos está en el rango [0, 10^4].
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

Recursión: 1 + máximo de la profundidad de los hijos.

## Complejidad

O(n) tiempo, O(h) espacio
