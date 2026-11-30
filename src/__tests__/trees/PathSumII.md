# 1.3.25. Path Sum II (LeetCode #113)

## 1. Planteamiento y premisa

Dada la raíz de un árbol binario (0 a 5000 nodos) y un entero `targetSum`, devolver todos los caminos raíz-hoja cuya suma sea `targetSum`. Cada camino es una lista de valores, no de nodos. Valores entre -1000 y 1000.

## 2. Enfoque

DFS con un arreglo `path` compartido que se modifica con `push` al entrar y `pop` al salir (backtracking). Se resta el valor del nodo a `remaining`. Al llegar a una hoja con `remaining === 0`, se guarda una copia de `path`.

Por qué funciona: en cada momento `path` contiene exactamente el camino raíz-nodo actual. Hacer `pop` al volver elimina el nodo y deja listo el estado para la rama hermana. Copiar solo al encontrar un resultado evita duplicar en cada paso.

## 3. Código de referencia

```ts
export function pathSum(root: TreeNode | null, targetSum: number): number[][] {
  const result: number[][] = [];
  const path: number[] = [];
  const dfs = (node: TreeNode | null, remaining: number): void => {
    if (node === null) return;
    path.push(node.val);
    remaining -= node.val;
    if (node.left === null && node.right === null && remaining === 0) {
      result.push([...path]);
    }
    dfs(node.left, remaining);
    dfs(node.right, remaining);
    path.pop();
  };
  dfs(root, targetSum);
  return result;
}
```

## 4. Explicación línea por línea

1. **Línea 2**: acumulador de caminos válidos.
2. **Línea 3**: camino actual (pila de valores).
3. **Línea 4**: `dfs` recibe el nodo y lo que falta por sumar.
4. **Línea 5**: subárbol vacío; no aporta nada.
5. **Línea 6**: incorpora el nodo al camino.
6. **Línea 7**: descuenta su valor del objetivo restante.
7. **Línea 8**: hoja con resto exacto en cero: camino válido.
8. **Línea 9**: copia del camino (si no se copia, quedaría mutado después).
9. **Línea 11-12**: explora ambos hijos con el resto actualizado.
10. **Línea 13**: retira el nodo al salir (backtracking).
11. **Línea 15**: arranca la búsqueda desde la raíz con el objetivo completo.

## 5. Paso a paso con ejemplo

Entrada: `root = [1,2,3]`, `targetSum = 4`. Árbol: 1 (izq 2, der 3).

| Llamada | `path` tras push | `remaining` | ¿Hoja y 0? | Acción |
|---|---|---|---|---|
| dfs(1, 4) | [1] | 3 | no | baja |
| dfs(2, 3) | [1,2] | 1 | no (hoja, pero 1 ≠ 0) | pop → [1] |
| dfs(3, 3) | [1,3] | 0 | sí | push copia [1,3] |
| (fin) | pop → [] | — | — | — |

Resultado: `[[1,3]]`.

## 6. Complejidad

- **Tiempo**: O(n²) en el peor caso, porque copiar un camino cuesta O(h) y puede haber O(n) caminos válidos de longitud O(n) en un árbol degenerado. Las visitas en sí son O(n).
- **Espacio**: O(h) para `path` y la pila de recursión, sin contar la salida.
