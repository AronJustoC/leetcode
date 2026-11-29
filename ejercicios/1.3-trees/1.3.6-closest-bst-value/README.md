# 1.3.6. Closest BST Value

**Sección:** Trees  
**LeetCode:** [#270](https://leetcode.com/problems/closest-binary-search-tree-value/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

270. Closest Binary Search Tree Value
Dificultad: Fácil

Dada la raíz `root` de un árbol binario de búsqueda y un valor `target`,
devuelve el valor del BST más cercano a `target`. Si hay varias respuestas,
devuelve la más pequeña.

Ejemplo 1:
  Input: root = [4,2,5,1,3], target = 3.714286
  Output: 4

Ejemplo 2:
  Input: root = [1], target = 4.428571
  Output: 1

Restricciones:
  - El número de nodos está en el rango [1, 10^4].
  - 0 <= Node.val <= 10^9
  - -10^9 <= target <= 10^9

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

Descender por el BST guardando el valor más cercano al target; izquierda o derecha según la comparación.

## Complejidad

O(h) tiempo, O(1) espacio
