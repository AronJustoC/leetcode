# 1.3.24. Recover Binary Search Tree

**Sección:** Trees  
**LeetCode:** [#99](https://leetcode.com/problems/recover-binary-search-tree/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

99. Recover Binary Search Tree
Dificultad: Media

Se te da la raíz `root` de un árbol binario de búsqueda (BST) en el que los
valores de exactamente dos nodos fueron intercambiados por error. Recupera
el árbol sin cambiar su estructura.

No devuelvas nada; modifica `root` in-place.

Ejemplo 1:
  Input: root = [1,3,null,null,2]
  Output: [3,1,null,null,2]
  Explicación: 3 no puede ser hijo izquierdo de 1 porque 3 > 1.
  Intercambiar 1 y 3 hace que el BST sea válido.

Ejemplo 2:
  Input: root = [3,1,4,null,null,2]
  Output: [2,1,4,null,null,3]
  Explicación: 2 no puede estar en el subárbol derecho de 3 porque 2 < 3.
  Intercambiar 2 y 3 hace que el BST sea válido.

Restricciones:
  - El número de nodos está en el rango [2, 1000].
  - -2^31 <= Node.val <= 2^31 - 1

Follow-up: Una solución con O(n) de espacio es bastante directa. ¿Puedes
idear una solución con O(1) de espacio?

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

Inorden detecta los dos nodos desordenados; luego se intercambian sus valores.

## Complejidad

O(n) tiempo, O(h) espacio
