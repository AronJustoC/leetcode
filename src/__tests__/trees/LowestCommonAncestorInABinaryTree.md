# 1.3.12. Lowest Common Ancestor in a Binary Tree (LeetCode #236)

## 1. Planteamiento y premisa

Dado un árbol binario `root` (sin orden de valores) y dos nodos `p` y `q` que existen en él y son distintos, devolver su ancestro común más bajo. Un nodo puede ser ancestro de sí mismo.

Restricciones relevantes:
- Hasta 10^5 nodos; valores únicos.
- `p != q`, ambos existen.

## 2. Enfoque

Al no haber orden, no se puede descartar ramas por valor. Se usa DFS en postorden:

- Si el nodo actual es `p` o `q`, se devuelve él mismo.
- Se busca recursivamente en izquierda y derecha.
- Si ambos lados devuelven algo no nulo, `p` y `q` están en ramas distintas bajo el nodo actual: ese nodo es el LCA.
- Si solo un lado devuelve algo, se propaga ese resultado hacia arriba (el LCA está en ese lado, o ya es ese nodo).

Funciona porque la búsqueda devuelve `null` en subárboles que no contienen ni `p` ni `q`.

## 3. Código de referencia

```ts
import { TreeNode } from '../../../src/dataStructures/TreeNode';

export function lowestCommonAncestor(
  root: TreeNode | null,
  p: TreeNode | null,
  q: TreeNode | null,
): TreeNode | null {
  if (root === null || root === p || root === q) {
    return root;
  }
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  if (left !== null && right !== null) {
    return root;
  }
  return left ?? right;
}
```

## 4. Explicación línea por línea

1. `import { TreeNode } ...`: tipo del nodo.
2. `export function lowestCommonAncestor(...)`: firma del ejercicio.
3. `if (root === null || root === p || root === q) {`: caso base: subárbol vacío, o nodo objetivo encontrado.
4. `return root;`: devuelve `null` (no hay objetivo aquí) o el propio `p`/`q` encontrado.
5. `const left = lowestCommonAncestor(root.left, p, q);`: busca en el subárbol izquierdo.
6. `const right = lowestCommonAncestor(root.right, p, q);`: busca en el subárbol derecho.
7. `if (left !== null && right !== null) {`: `p` y `q` aparecen en ramas distintas.
8. `return root;`: el nodo actual es el punto de unión, es decir, el LCA.
9. `return left ?? right;`: si solo un lado encontró algo, propagarlo; si ambos son `null`, devuelve `null`.

## 5. Paso a paso con ejemplo

Árbol: `[3,5,1,6,2,0,8,null,null,7,4]`, `p = 5`, `q = 1`.

| Paso | Nodo | Qué ocurre | Devuelve |
|---|---|---|---|
| 1 | 3 (raíz) | no es p ni q; baja a izquierda y derecha | — |
| 2 | 5 | es `p`: caso base, no baja | `5` |
| 3 | 1 | es `q`: caso base, no baja | `1` |
| 4 | 3 | `left = 5` y `right = 1`, ambos no nulos | `3` |

Resultado: `3`.

Caso `p = 5`, `q = 4`: en el nodo `5` el caso base devuelve `5` sin bajar, así que nunca se llega a `4`. En la raíz, `left = 5` y `right = null` (el subárbol derecho no contiene a `4`), por lo que se propaga `5`. Resultado: `5`, que es correcto porque un nodo puede ser ancestro de sí mismo.

## 6. Complejidad

- Tiempo: O(n), cada nodo se visita como máximo una vez.
- Espacio: O(h) por la pila de recursión, O(n) en el peor caso (árbol degenerado).
