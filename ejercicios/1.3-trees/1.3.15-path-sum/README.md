# 1.3.15. Path Sum

**Sección:** Trees  
**LeetCode:** [#112](https://leetcode.com/problems/path-sum/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

112. Path Sum
Dificultad: Fácil

Dada la raíz `root` de un árbol binario y un entero `targetSum`, devuelve
true si el árbol tiene un camino raíz-hoja tal que la suma de todos los
valores a lo largo del camino es igual a `targetSum`.

Una hoja es un nodo sin hijos.

Ejemplo 1:
  Input: root = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22
  Output: true
  Explicación: El camino raíz-hoja 5 -> 4 -> 11 -> 2 suma 22.

Ejemplo 2:
  Input: root = [1,2,3], targetSum = 5
  Output: false
  Explicación: Hay dos caminos raíz-hoja: (1 -> 2) suma 3 y (1 -> 3) suma 4.
  No hay ningún camino que sume 5.

Ejemplo 3:
  Input: root = [], targetSum = 0
  Output: false
  Explicación: Como el árbol está vacío, no hay caminos raíz-hoja.

Restricciones:
  - El número de nodos está en el rango [0, 5000].
  - -1000 <= Node.val <= 1000
  - -1000 <= targetSum <= 1000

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

DFS restando el valor del nodo al objetivo; una hoja con resto 0 significa true.

## Complejidad

O(n) tiempo, O(h) espacio
