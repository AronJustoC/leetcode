# 1.3.33. Inorder Successor in BST

**Sección:** Trees  
**LeetCode:** [#285](https://leetcode.com/problems/inorder-successor-in-bst/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

285. Inorder Successor in BST
Dificultad: Media

Dada la raíz `root` de un árbol binario de búsqueda y un nodo `p` del mismo,
devuelve el sucesor inorden de ese nodo en el BST. Si el nodo dado no tiene
sucesor inorden en el árbol, devuelve null.

El sucesor de un nodo `p` es el nodo con la clave más pequeña mayor que `p.val`.

Ejemplo 1:
  Input: root = [2,1,3], p = 1
  Output: 2
  Explicación: El sucesor inorden de 1 es 2. Nota que tanto p como el valor
  devuelto son de tipo TreeNode.

Ejemplo 2:
  Input: root = [5,3,6,2,4,null,null,1], p = 6
  Output: null
  Explicación: No hay sucesor inorden del nodo actual, así que la respuesta es null.

Restricciones:
  - El número de nodos está en el rango [1, 10^4].
  - -10^5 <= Node.val <= 10^5
  - Todos los Node.val son únicos.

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

Descender desde la raíz: si node.val > p.val, guardar candidato e ir a la izquierda; si no, ir a la derecha.

## Complejidad

O(h) tiempo, O(1) espacio
