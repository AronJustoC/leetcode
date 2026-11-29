# 1.3.34. Binary Tree Longest Consecutive Sequence

**Sección:** Trees  
**LeetCode:** [#298](https://leetcode.com/problems/binary-tree-longest-consecutive-sequence/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

298. Binary Tree Longest Consecutive Sequence
Dificultad: Media

Dada la raíz `root` de un árbol binario, devuelve la longitud del camino de
secuencia consecutiva más largo.

Un camino de secuencia consecutiva es un camino donde los valores aumentan
en uno a lo largo del camino. Nota que el camino puede empezar en cualquier
nodo del árbol, y no puedes ir de un nodo a su padre en el camino (solo de
padre a hijo).

Ejemplo 1:
  Input: root = [1,null,3,2,4,null,null,null,5]
  Output: 3
  Explicación: El camino de secuencia consecutiva más largo es 3-4-5, así
  que devuelve 3.

Ejemplo 2:
  Input: root = [2,null,3,2,null,1]
  Output: 2
  Explicación: El camino más largo es 2-3, no 3-2-1, así que devuelve 2.

Restricciones:
  - El número de nodos está en el rango [1, 3 * 10^4].
  - -3 * 10^4 <= Node.val <= 3 * 10^4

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

DFS pasando el padre y la longitud actual; si el hijo vale padre+1 la racha crece, si no reinicia en 1.

## Complejidad

O(n) tiempo, O(h) espacio
