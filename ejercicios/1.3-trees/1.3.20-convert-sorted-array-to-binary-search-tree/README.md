# 1.3.20. Convert Sorted Array to Binary Search Tree

**Sección:** Trees  
**LeetCode:** [#108](https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

108. Convert Sorted Array to Binary Search Tree
Dificultad: Fácil

Dado un arreglo de enteros `nums` ordenado de forma ascendente, conviértelo
en un árbol binario de búsqueda balanceado en altura.

Ejemplo 1:
  Input: nums = [-10,-3,0,5,9]
  Output: [0,-3,9,-10,null,5]
  Explicación: [0,-10,5,null,-3,null,9] también es aceptado.

Ejemplo 2:
  Input: nums = [1,3]
  Output: [3,1]
  Explicación: [1,null,3] y [3,1] son ambos BSTs balanceados en altura.

Restricciones:
  - 1 <= nums.length <= 10^4
  - -10^4 <= nums[i] <= 10^4
  - nums está ordenado en orden estrictamente creciente.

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

Tomar el punto medio como raíz y construir recursivamente las mitades izquierda y derecha.

## Complejidad

O(n) tiempo, O(log n) pila
