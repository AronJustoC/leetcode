# 1.3.5. Balanced Binary Tree

**Sección:** Trees  
**LeetCode:** [#110](https://leetcode.com/problems/balanced-binary-tree/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

110. Balanced Binary Tree
Dificultad: Fácil

Dado un árbol binario, determina si está balanceado en altura.
Un árbol binario balanceado en altura es aquel en el que la diferencia de
profundidad entre los dos subárboles de cada nodo nunca es mayor que uno.

Ejemplo 1:
  Input: root = [3,9,20,null,null,15,7]
  Output: true

Ejemplo 2:
  Input: root = [1,2,2,3,3,null,null,4,4]
  Output: false

Ejemplo 3:
  Input: root = []
  Output: true

Restricciones:
  - El número de nodos está en el rango [0, 5000].
  - -10^4 <= Node.val <= 10^4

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

DFS que devuelve la altura, o -1 si algún subárbol está desbalanceado (corte temprano).

## Complejidad

O(n) tiempo, O(h) espacio
