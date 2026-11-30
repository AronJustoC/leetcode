# 1.3.5 Balanced Binary Tree (LeetCode #110)

## 1. Planteamiento y premisa

Dado un árbol binario, determina si está balanceado en altura: para cada nodo, la diferencia de altura entre sus dos subárboles es como máximo 1.

- Nodos en `[0, 5000]`, valores en `[-10^4, 10^4]`.

## 2. Enfoque

Calcular la altura en postorden y, si en algún nodo se detecta desbalance, propagar un centinela `-1` hacia arriba para cortar la búsqueda. Así cada nodo se visita una sola vez, en lugar de recalcular alturas por cada nodo (lo que costaría O(n²)).

## 3. Código de referencia

```ts
export function isBalanced(root: TreeNode | null): boolean {
  const height = (node: TreeNode | null): number => {
    if (!node) return 0;
    const left = height(node.left);
    if (left === -1) return -1;
    const right = height(node.right);
    if (right === -1) return -1;
    if (Math.abs(left - right) > 1) return -1;
    return 1 + Math.max(left, right);
  };
  return height(root) !== -1;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma; devuelve un booleano.
2. **Línea 2**: `height` devuelve la altura del subárbol, o `-1` si ese subárbol está desbalanceado.
3. **Línea 3**: el árbol vacío tiene altura 0.
4. **Línea 4**: altura del subárbol izquierdo (recursión).
5. **Línea 5**: si la izquierda ya está desbalanceada, no hace falta seguir: corte temprano.
6. **Línea 6**: altura del subárbol derecho.
7. **Línea 7**: mismo corte temprano para la derecha.
8. **Línea 8**: si la diferencia de alturas supera 1, este nodo está desbalanceado; devuelve `-1`.
9. **Línea 9**: subárbol equilibrado: altura = 1 + la mayor de las dos.
10. **Línea 10**: cierre de `height`.
11. **Línea 11**: el árbol es balanceado si la altura de la raíz no es `-1`.

## 5. Paso a paso

Entrada 2 (no balanceado): `root = [1,2,2,3,3,null,null,4,4]`.

| Nodo | left (altura) | right (altura) | Decisión | Devuelve |
|---|---|---|---|---|
| 4 (hoja) | 0 | 0 | 1 + 0 | 1 |
| 3 (el de la izq.) | 1 | 1 | diferencia 0 | 2 |
| 3 (el de la der., hoja) | 0 | 0 | - | 1 |
| 2 (izq.) | 2 | 1 | diferencia 1 | 3 |
| 2 (der., hoja) | 0 | 0 | - | 1 |
| 1 (raíz) | 3 | 1 | diferencia 2 > 1 | -1 |

La raíz devuelve `-1`, así que `isBalanced` devuelve `false`.

## 6. Complejidad

- Tiempo: O(n), un solo recorrido postorden con corte temprano.
- Espacio: O(h) por la pila de recursión.
