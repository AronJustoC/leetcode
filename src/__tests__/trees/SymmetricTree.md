# 1.3.4 Symmetric Tree (LeetCode #101)

## 1. Planteamiento y premisa

Dada la raíz `root` de un árbol binario, determina si es simétrico respecto a su centro (espejo de sí mismo).

- Nodos en `[1, 1000]`, valores en `[-100, 100]`.
- Follow-up: resolverlo de forma recursiva e iterativa.

## 2. Enfoque

Un árbol es simétrico si su subárbol izquierdo es el espejo del derecho. Dos nodos `a` y `b` son espejo si:

- sus valores son iguales;
- `a.left` es espejo de `b.right` (exterior);
- `a.right` es espejo de `b.left` (interior).

Se compara en paralelo, cruzando los lados.

## 3. Código de referencia

```ts
export function isSymmetric(root: TreeNode | null): boolean {
  const mirror = (a: TreeNode | null, b: TreeNode | null): boolean => {
    if (!a || !b) return a === b;
    return a.val === b.val && mirror(a.left, b.right) && mirror(a.right, b.left);
  };
  return !root || mirror(root.left, root.right);
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma; devuelve un booleano.
2. **Línea 2**: función auxiliar que compara dos subárboles como espejo.
3. **Línea 3**: si alguno es `null`, son espejo solo si ambos lo son (`a === b`).
4. **Línea 4**: los valores deben coincidir y los pares cruzados (exterior e interior) deben ser espejo. `&&` corta en cuanto algo falla.
5. **Línea 5**: cierre de la auxiliar.
6. **Línea 6**: árbol vacío es simétrico (`!root`); si no, compara el izquierdo con el derecho.
7. **Línea 7**: cierre de la función.

## 5. Paso a paso

Entrada 2 (no simétrico): `root = [1,2,2,null,3,null,3]`.

| Llamada | a | b | Valores | Resultado |
|---|---|---|---|---|
| 0 | 2 (izq.) | 2 (der.) | 2 = 2 | sigue |
| 1 | a.left = null | b.right = 3 | - | `null === 3` → false |

Corta en la llamada 1 y devuelve `false`.

Entrada 1 (simétrico) `[1,2,2,3,4,4,3]`: las llamadas `(2,2)`, `(3,3)` y `(4,4)` pasan todas, y la comparación cruzada de nodos hoja devuelve `true`. Resultado `true`.

## 6. Complejidad

- Tiempo: O(n), cada nodo se compara una vez.
- Espacio: O(h) por la pila de recursión (O(n) en el peor caso).
