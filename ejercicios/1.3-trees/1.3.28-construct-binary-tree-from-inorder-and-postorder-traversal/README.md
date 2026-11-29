# 1.3.28. Construct Binary Tree from Inorder and Postorder Traversal

**Sección:** Trees  
**LeetCode:** [#106](https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

106. Construct Binary Tree from Inorder and Postorder Traversal
Dificultad: Media

Dados dos arreglos de enteros `inorder` y `postorder`, donde `inorder` es el
recorrido inorden de un árbol binario y `postorder` es el recorrido en
postorden del mismo árbol, construye y devuelve el árbol binario.

Ejemplo 1:
  Input: inorder = [9,3,15,20,7], postorder = [9,15,7,20,3]
  Output: [3,9,20,null,null,15,7]

Ejemplo 2:
  Input: inorder = [-1], postorder = [-1]
  Output: [-1]

Restricciones:
  - 1 <= inorder.length <= 3000
  - postorder.length == inorder.length
  - -3000 <= inorder[i], postorder[i] <= 3000
  - inorder y postorder contienen valores únicos.
  - Cada valor de postorder también aparece en inorder.
  - Se garantiza que inorder es el recorrido inorden del árbol.
  - Se garantiza que postorder es el recorrido en postorden del árbol.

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

El último de postorden es la raíz; recorrer postorden desde el final construyendo primero la derecha. Mapa de índices de inorden.

## Complejidad

O(n) tiempo, O(n) espacio
