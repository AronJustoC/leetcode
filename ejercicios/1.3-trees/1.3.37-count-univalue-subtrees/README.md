# 1.3.37. Count Univalue Subtrees

**Sección:** Trees  
**LeetCode:** [#250](https://leetcode.com/problems/count-univalue-subtrees/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

250. Count Univalue Subtrees
Dificultad: Media

Dada la raíz `root` de un árbol binario, devuelve el número de subárboles
uni-valor.

Un subárbol uni-valor significa que todos los nodos del subárbol tienen el
mismo valor.

Ejemplo 1:
  Input: root = [5,1,5,5,5,null,5]
  Output: 4

Ejemplo 2:
  Input: root = []
  Output: 0

Ejemplo 3:
  Input: root = [5,5,5,5,5,null,5]
  Output: 6

Restricciones:
  - El número de nodos está en el rango [0, 1000].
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

DFS postorden: un subárbol es univalor si sus hijos lo son y tienen el mismo valor que la raíz; contar esos casos.

## Complejidad

O(n) tiempo, O(h) espacio
