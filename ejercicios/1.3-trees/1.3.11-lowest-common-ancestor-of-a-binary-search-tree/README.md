# 1.3.11. Lowest Common Ancestor of a Binary Search Tree

**Sección:** Trees  
**LeetCode:** [#235](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

235. Lowest Common Ancestor of a Binary Search Tree
Dificultad: Media

Dado un árbol binario de búsqueda (BST), encuentra el ancestro común más
bajo (LCA) de dos nodos dados.

Según la definición de LCA en Wikipedia: "El ancestro común más bajo se
define entre dos nodos p y q como el nodo más bajo en T que tiene a p y a q
como descendientes (donde permitimos que un nodo sea descendiente de sí mismo)".

Ejemplo 1:
  Input: root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8
  Output: 6
  Explicación: El LCA de los nodos 2 y 8 es 6.

Ejemplo 2:
  Input: root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4
  Output: 2
  Explicación: El LCA de los nodos 2 y 4 es 2, ya que un nodo puede ser
  descendiente de sí mismo.

Ejemplo 3:
  Input: root = [2,1], p = 2, q = 1
  Output: 2

Restricciones:
  - El número de nodos está en el rango [2, 10^5].
  - -10^9 <= Node.val <= 10^9
  - Todos los Node.val son únicos.
  - p != q
  - p y q existen en el BST.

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

Si ambos valores son menores que la raíz, ir a la izquierda; si son mayores, a la derecha; si se separan, la raíz es el ancestro.

## Complejidad

O(h) tiempo, O(1) espacio iterativo
