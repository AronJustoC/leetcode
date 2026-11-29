# 1.3.7. Postorder Traversal

**Sección:** Trees  
**LeetCode:** [#145](https://leetcode.com/problems/binary-tree-postorder-traversal/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

145. Binary Tree Postorder Traversal
Dificultad: Fácil

Dada la raíz `root` de un árbol binario, devuelve el recorrido en postorden
(izquierda, derecha, raíz) de los valores de sus nodos.

Ejemplo 1:
  Input: root = [1,null,2,3]
  Output: [3,2,1]

Ejemplo 2:
  Input: root = [1,2,3,4,5,null,8,null,null,6,7,9]
  Output: [4,6,7,5,2,9,8,3,1]

Ejemplo 3:
  Input: root = []
  Output: []

Ejemplo 4:
  Input: root = [1]
  Output: [1]

Restricciones:
  - El número de nodos está en el rango [0, 100].
  - -100 <= Node.val <= 100

Follow-up: La solución recursiva es trivial, ¿puedes hacerlo de forma iterativa?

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

Izquierda, derecha, raíz. Iterativo: recorrer raíz, derecha, izquierda y revertir el resultado.

## Complejidad

O(n) tiempo, O(h) espacio
