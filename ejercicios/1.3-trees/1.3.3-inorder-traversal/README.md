# 1.3.3. Inorder Traversal

**Sección:** Trees  
**LeetCode:** [#94](https://leetcode.com/problems/binary-tree-inorder-traversal/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

94. Binary Tree Inorder Traversal
Dificultad: Fácil

Dada la raíz `root` de un árbol binario, devuelve el recorrido inorden
(izquierda, raíz, derecha) de los valores de sus nodos.

Ejemplo 1:
  Input: root = [1,null,2,3]
  Output: [1,3,2]

Ejemplo 2:
  Input: root = [1,2,3,4,5,null,8,null,null,6,7,9]
  Output: [4,2,6,5,7,1,3,9,8]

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

Izquierda, raíz, derecha. Iterativo: bajar apilando a la izquierda, visitar al sacar y luego ir a la derecha.

## Complejidad

O(n) tiempo, O(h) espacio
