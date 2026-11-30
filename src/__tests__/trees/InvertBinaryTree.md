# 1.3.9 Invert Binary Tree (LeetCode #226)

## 1. Planteamiento y premisa

Dada la raíz de un árbol binario, invierte el árbol (espejo: intercambia los hijos izquierdo y derecho de cada nodo) y devuelve la raíz.

- Nodos en `[0, 100]`, valores en `[-100, 100]`.
- Se modifica el árbol en sitio.

## 2. Enfoque

Invertir el árbol = invertir el subárbol izquierdo, invertir el derecho e intercambiarlos. Se hace recursivamente, en postorden: primero se invierten los hijos y luego se reasignan.

## 3. Código de referencia

```ts
export function invertTree(root: TreeNode | null): TreeNode | null {
  if (root === null) return null;
  const left = invertTree(root.left);
  root.left = invertTree(root.right);
  root.right = left;
  return root;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma; devuelve la raíz (posiblemente la misma).
2. **Línea 2**: caso base. Un subárbol vacío ya está invertido.
3. **Línea 3**: invierte el subárbol izquierdo y guarda el resultado en una variable temporal, sin tocar aún `root.left`.
4. **Línea 4**: el hijo izquierdo pasa a ser el derecho invertido.
5. **Línea 5**: el hijo derecho pasa a ser el izquierdo invertido (guardado en la línea 3).
6. **Línea 6**: devuelve el nodo, ya con sus hijos intercambiados.
7. **Línea 7**: cierre de la función.

## 5. Paso a paso

Entrada: `root = [2,1,3]`.

| Paso | Operación | Estado del nodo 2 |
|---|---|---|
| 0 | inicio | left = 1, right = 3 |
| 1 | `left = invert(1)` (hoja, devuelve 1) | left = 1, right = 3, tmp left = 1 |
| 2 | `root.left = invert(3)` | left = 3, right = 3 |
| 3 | `root.right = left` (tmp = 1) | left = 3, right = 1 |

Salida: árbol `[2,3,1]`.

## 6. Complejidad

- Tiempo: O(n), cada nodo se visita una vez.
- Espacio: O(h) por la pila de recursión.
