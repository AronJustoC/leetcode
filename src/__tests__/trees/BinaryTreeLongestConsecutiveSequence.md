# 1.3.34. Binary Tree Longest Consecutive Sequence

## 1. Planteamiento y premisa

Dada la raíz de un árbol binario, devolver la longitud de la secuencia consecutiva más larga, donde los valores suben exactamente en 1 de padre a hijo. No se puede subir del hijo al padre; el camino puede empezar en cualquier nodo.

- Entrada: `root: TreeNode | null`. Nodos en `[1, 3*10^4]`.
- Salida: `number`, longitud (cantidad de nodos) de la secuencia.

Ejemplo: `root = [1,null,3,2,4,null,null,null,5]` → `3` (3-4-5).

## 2. Enfoque

DFS desde la raíz pasando dos datos: el valor del padre y la longitud de la racha actual que llega a ese padre. Si el nodo vale `padre + 1`, la racha crece en 1; si no, la racha reinicia en 1 (el propio nodo). Cada nodo actualiza un máximo global.

Por qué funciona: la racha de un nodo depende solo de su padre y de la racha que el padre tenía, así que se puede propagar hacia abajo sin mirar a los hermanos. El máximo global cubre todos los caminos, porque cada nodo se visita y registra su racha.

## 3. Código de referencia

```ts
import { TreeNode } from '../../../src/dataStructures/TreeNode';

export function longestConsecutive(root: TreeNode | null): number {
  let best = 0;
  const dfs = (node: TreeNode | null, parent: number | null, len: number): void => {
    if (node === null) return;
    const current = parent !== null && node.val === parent + 1 ? len + 1 : 1;
    best = Math.max(best, current);
    dfs(node.left, node.val, current);
    dfs(node.right, node.val, current);
  };
  dfs(root, null, 0);
  return best;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: importa `TreeNode`.
2. **Línea 3**: firma exportada.
3. **Línea 4**: `best` es el máximo global encontrado.
4. **Línea 5**: `dfs` recibe el nodo, el valor del padre (`null` en la raíz) y la racha que llega al padre.
5. **Línea 6**: caso base; un hueco no tiene racha.
6. **Línea 7**: si el valor es `padre + 1`, la racha crece (`len + 1`); si no, empieza en 1. En la raíz (`parent === null`) siempre es 1.
7. **Línea 8**: actualiza el máximo global con la racha de este nodo.
8. **Línea 9**: recurre al hijo izquierdo pasando este nodo como padre y su racha.
9. **Línea 10**: igual para el hijo derecho.
10. **Línea 12**: inicia el DFS desde la raíz sin padre y racha 0.
11. **Línea 13**: devuelve el máximo.

## 5. Paso a paso con ejemplo

Entrada: `root = [2,null,3,2,null,1]`. Árbol: 2 → der 3; 3 → izq 2; 2 → izq 1.

| Llamada `dfs(node, padre, len)` | `node.val === padre+1`? | `current` | `best` |
|---|---|---|---|
| `(2, null, 0)` | (padre null) | 1 | 1 |
| `(3, 2, 1)` | 3 === 3 sí | 2 | 2 |
| `(2, 3, 2)` | 2 === 4 no | 1 | 2 |
| `(1, 2, 1)` | 1 === 3 no | 1 | 2 |

Resultado: `2` (2-3). El camino 3-2-1 no cuenta porque baja de 3 a 2 (no sube en 1).

## 6. Complejidad

- Tiempo: O(n). Cada nodo se visita una vez.
- Espacio: O(h) por la pila de recursión.
