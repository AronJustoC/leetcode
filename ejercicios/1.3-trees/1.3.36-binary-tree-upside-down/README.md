# 1.3.36. Binary Tree Upside Down

**Sección:** Trees  
**LeetCode:** [#156](https://leetcode.com/problems/binary-tree-upside-down/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

156. Binary Tree Upside Down
Dificultad: Media

Dada la raíz `root` de un árbol binario, dale la vuelta (upside down) y
devuelve la nueva raíz.

Puedes darle la vuelta al árbol con los siguientes pasos:
  1. El hijo izquierdo original se convierte en la nueva raíz.
  2. La raíz original se convierte en el nuevo hijo derecho.
  3. El hijo derecho original se convierte en el nuevo hijo izquierdo.

Los pasos anteriores se aplican nivel por nivel. Se garantiza que cada nodo
derecho tiene un nodo hermano (un nodo izquierdo con el mismo padre) y no
tiene hijos.

Ejemplo 1:
  Input: root = [1,2,3,4,5]
  Output: [4,5,2,null,null,3,1]

Ejemplo 2:
  Input: root = []
  Output: []

Ejemplo 3:
  Input: root = [1]
  Output: [1]

Restricciones:
  - El número de nodos está en el rango [0, 10].
  - 1 <= Node.val <= 10
  - Cada nodo derecho del árbol tiene un nodo hermano.
  - Cada nodo derecho del árbol no tiene hijos.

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

El hijo izquierdo pasa a ser la raíz; el nodo actual pasa a ser hijo derecho y el hijo derecho antiguo hijo izquierdo.

## Complejidad

O(n) tiempo, O(h) espacio
