# 1.3.11. Lowest Common Ancestor of a Binary Search Tree (LeetCode #235)

## 1. Planteamiento y premisa

Dado un BST `root` y dos nodos `p` y `q` (existentes, distintos), devolver su ancestro común más bajo (LCA). Un nodo puede ser descendiente de sí mismo.

Restricciones relevantes:
- Hasta 10^5 nodos; valores únicos.
- `p != q` y ambos existen en el árbol.

## 2. Enfoque

Propiedad del BST: todos los valores del subárbol izquierdo son menores que la raíz y los del derecho, mayores.

- Si `p` y `q` son ambos menores que la raíz, el LCA está a la izquierda.
- Si ambos son mayores, el LCA está a la derecha.
- En cualquier otro caso (se separan, o uno es la raíz), la raíz actual es el LCA.

No hace falta recorrer todo el árbol: en cada paso se descarta un subárbol entero. Como `p` y `q` existen, el bucle siempre termina en el LCA.

## 3. Código de referencia

```ts
import { TreeNode } from '../../../src/dataStructures/TreeNode';

export function lowestCommonAncestor(
  root: TreeNode | null,
  p: TreeNode | null,
  q: TreeNode | null,
): TreeNode | null {
  let node = root;
  while (node) {
    if (p!.val < node.val && q!.val < node.val) {
      node = node.left;
    } else if (p!.val > node.val && q!.val > node.val) {
      node = node.right;
    } else {
      return node;
    }
  }
  return null;
}
```

## 4. Explicación línea por línea

1. `import { TreeNode } ...`: tipo del nodo (`val`, `left`, `right`).
2. `export function lowestCommonAncestor(...)`: firma exigida por el ejercicio.
3. `let node = root;`: cursor que recorre el árbol desde la raíz.
4. `while (node) {`: se repite mientras haya nodo; si llega a `null` no hay LCA (no ocurre con entradas válidas).
5. `if (p!.val < node.val && q!.val < node.val)`: ambos objetivos están en el subárbol izquierdo.
6. `node = node.left;`: descartar la derecha y seguir a la izquierda.
7. `} else if (p!.val > node.val && q!.val > node.val) {`: ambos están a la derecha.
8. `node = node.right;`: descartar la izquierda y seguir a la derecha.
9. `} else {`: los valores se separan o coinciden con `node`.
10. `return node;`: `node` es el ancestro más bajo que tiene a `p` y `q` en sus subárboles (o es uno de ellos).
11. `return null;`: solo se alcanza con entradas inválidas.

## 5. Paso a paso con ejemplo

Árbol: `[6,2,8,0,4,7,9,null,null,3,5]`, `p = 2`, `q = 4`.

| Paso | node | Comparación | Acción |
|---|---|---|---|
| 1 | 6 | 2<6 y 4<6 | ir a la izquierda |
| 2 | 2 | 2>2 no; 2<2 no; caso else | `2` se separa de `4` (4>2) |
| 3 | — | — | retorna `2` |

Resultado: `2`, que es correcto (un nodo puede ser ancestro de sí mismo).

Otro caso, `p = 2`, `q = 8`:
- Paso 1, node=6: 2<6 pero 8>6 → caso else → retorna `6`.

## 6. Complejidad

- Tiempo: O(h), donde h es la altura del árbol (O(log n) si está balanceado, O(n) en el peor caso).
- Espacio: O(1), la versión iterativa no usa pila de llamadas.
