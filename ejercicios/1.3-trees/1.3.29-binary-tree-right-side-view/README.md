# 1.3.29. Binary Tree Right Side View

**Sección:** Trees  
**LeetCode:** [#199](https://leetcode.com/problems/binary-tree-right-side-view/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

199. Binary Tree Right Side View
Dificultad: Media

Dada la raíz `root` de un árbol binario, imagina que estás parado a su lado
derecho; devuelve los valores de los nodos que puedes ver, ordenados de
arriba hacia abajo.

Ejemplo 1:
  Input: root = [1,2,3,null,5,null,4]
  Output: [1,3,4]

Ejemplo 2:
  Input: root = [1,2,3,4,null,null,null,5]
  Output: [1,3,4,5]

Ejemplo 3:
  Input: root = [1,null,3]
  Output: [1,3]

Ejemplo 4:
  Input: root = []
  Output: []

Restricciones:
  - El número de nodos está en el rango [0, 100].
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

BFS por niveles tomando el último nodo de cada nivel.

## Complejidad

O(n) tiempo, O(n) espacio
