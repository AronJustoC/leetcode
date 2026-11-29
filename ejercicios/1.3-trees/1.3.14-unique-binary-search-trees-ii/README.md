# 1.3.14. Unique Binary Search Trees II

**Sección:** Trees  
**LeetCode:** [#95](https://leetcode.com/problems/unique-binary-search-trees-ii/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

95. Unique Binary Search Trees II
Dificultad: Media

Dado un entero `n`, devuelve todos los BSTs estructuralmente únicos que
tienen exactamente `n` nodos con valores únicos de 1 a n. Puedes devolver
la respuesta en cualquier orden.

Ejemplo 1:
  Input: n = 3
  Output: [[1,null,2,null,3],[1,null,3,2],[2,1,3],[3,1,null,null,2],[3,2,null,1]]

Ejemplo 2:
  Input: n = 1
  Output: [[1]]

Restricciones:
  - 1 <= n <= 8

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

Recursión por rango [start, end]: cada valor es raíz y se combinan subárboles izquierdos y derechos.

## Complejidad

Depende del número de árboles generados (Catalan(n)); O(h) pila
