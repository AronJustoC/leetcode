# 1.3.4. Symmetric Tree

**Sección:** Trees  
**LeetCode:** [#101](https://leetcode.com/problems/symmetric-tree/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

101. Symmetric Tree
Dificultad: Fácil

Dada la raíz `root` de un árbol binario, comprueba si es un espejo de sí
mismo (es decir, simétrico alrededor de su centro).

Ejemplo 1:
  Input: root = [1,2,2,3,4,4,3]
  Output: true

Ejemplo 2:
  Input: root = [1,2,2,null,3,null,3]
  Output: false

Restricciones:
  - El número de nodos está en el rango [1, 1000].
  - -100 <= Node.val <= 100

Follow-up: ¿Puedes resolverlo tanto de forma recursiva como iterativa?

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

Comparar izquierda con derecha en espejo: left.left con right.right y left.right con right.left.

## Complejidad

O(n) tiempo, O(h) espacio
