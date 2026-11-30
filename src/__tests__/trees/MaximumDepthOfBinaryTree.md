# 1.3.8 Maximum Depth of Binary Tree (LeetCode #104)

## 1. Planteamiento y premisa

Dada la raíz de un árbol binario, devuelve su profundidad máxima: el número de nodos del camino más largo desde la raíz hasta una hoja.

- Nodos en `[0, 10^4]`, valores en `[-100, 100]`.
- Un árbol vacío tiene profundidad 0.

## 2. Enfoque

La profundidad de un árbol es `1 + max(profundidad del izquierdo, profundidad del derecho)`. El caso base es `null`, con profundidad 0. Es una recursión directa sobre esa definición.

## 3. Código de referencia

```ts
export function maxDepth(root: TreeNode | null): number {
  if (root === null) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma; devuelve un número.
2. **Línea 2**: caso base. Un subárbol vacío aporta profundidad 0.
3. **Línea 3**: el nodo actual cuenta como 1, más el máximo de sus dos subárboles.
4. **Línea 4**: cierre de la función.

## 5. Paso a paso

Entrada: `root = [3,9,20,null,null,15,7]`.

| Llamada | Nodo | Subllamadas | Resultado |
|---|---|---|---|
| 1 | 3 | izq: 9, der: 20 | 1 + max(...) |
| 2 | 9 | izq: null (0), der: null (0) | 1 |
| 3 | 20 | izq: 15, der: 7 | 1 + max(1, 1) = 2 |
| 4 | 15 | - (hoja) | 1 |
| 5 | 7 | - (hoja) | 1 |
| 1 (cierre) | 3 | - | 1 + max(1, 2) = 3 |

Salida: `3`.

## 6. Complejidad

- Tiempo: O(n), cada nodo se visita una vez.
- Espacio: O(h) por la pila de recursión. Con árbol equilibrado es O(log n); en el peor caso, O(n).
