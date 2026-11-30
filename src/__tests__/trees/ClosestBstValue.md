# 1.3.6 Closest BST Value (LeetCode #270)

## 1. Planteamiento y premisa

Dada la raíz de un BST y un `target` (número real), devuelve el valor del árbol más cercano a `target`. En caso de empate, devuelve el menor.

- Nodos en `[1, 10^4]`, valores en `[0, 10^9]`, `target` en `[-10^9, 10^9]`.
- Se aprovecha que es un BST.

## 2. Enfoque

Descender por el BST como si buscáramos `target`. En cada nodo, comparar su distancia con la mejor encontrada hasta ahora, y avanzar hacia el lado donde estaría `target` (izquierda si `target < val`, derecha si no). Un BST garantiza que el resto de candidatos está en ese lado, así que el descenso visita solo una rama, de longitud h.

## 3. Código de referencia

```ts
export function closestValue(root: TreeNode | null, target: number): number {
  let closest = root!.val;
  let node = root;
  while (node) {
    const d = Math.abs(node.val - target);
    const best = Math.abs(closest - target);
    if (d < best || (d === best && node.val < closest)) closest = node.val;
    node = target < node.val ? node.left : node.right;
  }
  return closest;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma; devuelve el valor más cercano.
2. **Línea 2**: el mejor candidato inicial es la raíz. El `!` es válido porque hay al menos un nodo.
3. **Línea 3**: `node` recorre el árbol desde la raíz.
4. **Línea 4**: mientras haya nodo que visitar.
5. **Línea 5**: distancia absoluta del nodo actual al `target`.
6. **Línea 6**: distancia del mejor candidato actual.
7. **Línea 7**: se reemplaza si el nodo está más cerca, o si empata y es menor (regla del desempate).
8. **Línea 8**: se baja hacia el lado donde estaría `target`. En un BST, los valores mayores a la derecha y menores a la izquierda.
9. **Línea 9**: cierre del bucle.
10. **Línea 10**: devuelve el mejor candidato.

## 5. Paso a paso

Entrada: `root = [4,2,5,1,3]`, `target = 3.714286`.

| Paso | node | d = \|node − target\| | closest (antes) | Decisión | Siguiente node |
|---|---|---|---|---|---|
| 0 | - | - | 4 | inicio | - |
| 1 | 4 | 0.285714 | 4 | empate, 4 < 4 no | 3.714 < 4 → left = 2 |
| 2 | 2 | 1.714286 | 4 | no mejora | 3.714 ≥ 2 → right = 3 |
| 3 | 3 | 0.714286 | 4 | no mejora (0.714 > 0.286) | 3.714 ≥ 3 → right = null |

Fin. Devuelve `4`.

Entrada 2: `root = [1]`, `target = 4.428571`. Solo hay un nodo, así que devuelve `1`.

## 6. Complejidad

- Tiempo: O(h). Con un BST equilibrado es O(log n); en el peor caso O(n).
- Espacio: O(1), iterativo.
