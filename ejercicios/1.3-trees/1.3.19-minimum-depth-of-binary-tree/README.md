# 1.3.19. Minimum Depth of Binary Tree

**Sección:** Trees  
**LeetCode:** [#111](https://leetcode.com/problems/minimum-depth-of-binary-tree/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

111. Minimum Depth of Binary Tree
Dificultad: Fácil

Dado un árbol binario, encuentra su profundidad mínima.
La profundidad mínima es el número de nodos a lo largo del camino más corto
desde la raíz hasta la hoja más cercana.

Nota: Una hoja es un nodo sin hijos.

Ejemplo 1:
  Input: root = [3,9,20,null,null,15,7]
  Output: 2

Ejemplo 2:
  Input: root = [2,null,3,null,4,null,5,null,6]
  Output: 5

Restricciones:
  - El número de nodos está en el rango [0, 10^5].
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

BFS: la primera hoja encontrada da la profundidad mínima. La recursión simple falla con un solo hijo.

## Complejidad

O(n) tiempo, O(n) espacio peor caso
