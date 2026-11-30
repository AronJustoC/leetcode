# 1.3.10 Same Tree (LeetCode #100)

## 1. Planteamiento y premisa

Dadas las raíces `p` y `q` de dos árboles binarios, indica si son iguales: misma estructura y mismos valores en las mismas posiciones.

- Nodos en ambos árboles en `[0, 100]`, valores en `[-10^4, 10^4]`.

## 2. Enfoque

Recorrer ambos árboles en paralelo:

- si uno de los nodos actuales es `null` y el otro no, la estructura difiere;
- si ambos son `null`, son iguales;
- si ambos existen, sus valores deben coincidir y sus hijos izquierdos y derechos deben ser iguales.

## 3. Código de referencia

```ts
export function isSameTree(p: TreeNode | null, q: TreeNode | null): boolean {
  if (!p || !q) return p === q;
  return p.val === q.val && isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma; devuelve un booleano.
2. **Línea 2**: si alguno de los dos es `null`, son iguales solo si ambos lo son (`p === q`). Cubre estructura distinta y el caso de dos vacíos.
3. **Línea 3**: ambos existen: los valores deben coincidir y, con `&&`, las dos ramas deben ser iguales. `&&` corta en cuanto una falla.
4. **Línea 4**: cierre de la función.

## 5. Paso a paso

Entrada 2: `p = [1,2]`, `q = [1,null,2]`.

| Llamada | p | q | Resultado |
|---|---|---|---|
| 1 | 1 | 1 | valores iguales; comprobar hijos |
| 2 | p.left = 2 | q.left = null | `!q` → `2 === null` → false |

Corta en la llamada 2. Devuelve `false`.

Entrada 1: `p = [1,2,3]`, `q = [1,2,3]`: todas las llamadas comparan valores iguales y estructuras iguales, con lo que el resultado es `true`.

## 6. Complejidad

- Tiempo: O(min(n, m)), donde n y m son los tamaños de los árboles. En el peor caso es O(n) si son iguales.
- Espacio: O(h) por la pila de recursión.
