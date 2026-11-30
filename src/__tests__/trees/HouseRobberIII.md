# 1.3.32. House Robber III

## 1. Planteamiento y premisa

Dado un árbol binario, cada nodo es una casa con `val` de dinero. No se pueden robar dos casas conectadas directamente (padre-hijo). Devolver el máximo dinero robable.

- Entrada: `root: TreeNode | null`. Nodos en `[1, 10^4]`, `0 <= val <= 10^4`.
- Salida: `number` con el total máximo.

Ejemplo: `root = [3,2,3,null,3,null,1]` → `7` (3 + 3 + 1).

## 2. Enfoque

Programación dinámica sobre el árbol (DP en árbol). Cada nodo devuelve un par `[robar, noRobar]`:

- `robar`: mejor total de la subárbol si se roba este nodo. Entonces los hijos no se pueden robar: `val + skipIzq + skipDer`.
- `noRobar`: mejor total si no se roba este nodo. Entonces cada hijo puede robarse o no, lo que sea mejor: `max(robIzq, skipIzq) + max(robDer, skipDer)`.

La respuesta en la raíz es `max(robar, noRobar)`. Funciona porque cada subárbol resuelve su decisión de forma independiente y solo necesita saber si su padre fue robado. Se calcula una vez por nodo, sin recalcular subproblemas.

## 3. Código de referencia

```ts
import { TreeNode } from '../../../src/dataStructures/TreeNode';

function dfs(node: TreeNode | null): [number, number] {
  if (node === null) return [0, 0];
  const [leftRob, leftSkip] = dfs(node.left);
  const [rightRob, rightSkip] = dfs(node.right);
  const rob = node.val + leftSkip + rightSkip;
  const skip = Math.max(leftRob, leftSkip) + Math.max(rightRob, rightSkip);
  return [rob, skip];
}

export function rob(root: TreeNode | null): number {
  const [robRoot, skipRoot] = dfs(root);
  return Math.max(robRoot, skipRoot);
}
```

## 4. Explicación línea por línea

1. **Línea 1**: importa `TreeNode`.
2. **Línea 3**: `dfs` devuelve la tupla `[robar, noRobar]` para el subárbol de `node`.
3. **Línea 4**: caso base; un hueco no aporta dinero en ninguna opción.
4. **Línea 5**: resuelve el subárbol izquierdo y obtiene `[robIzq, skipIzq]`.
5. **Línea 6**: igual para el subárbol derecho.
6. **Línea 7**: si robo este nodo, los hijos quedan prohibidos; se suman sus opciones "no robar" (`skipIzq`, `skipDer`).
7. **Línea 8**: si no robo este nodo, cada hijo aporta su mejor opción (robar o no); se suman.
8. **Línea 9**: devuelve el par para el padre.
9. **Línea 12**: firma exportada.
10. **Línea 13**: calcula la tupla de la raíz.
11. **Línea 14**: la respuesta es el mejor entre robar o no la raíz.

## 5. Paso a paso con ejemplo

Entrada: `root = [3,2,3,null,3,null,1]`. Árbol: 3 con izq 2 (der 3) y der 3 (der 1).

| Nodo (val) | Hijos | `[robar, noRobar]` |
|---|---|---|
| 3 (nieto izq. de 2) | ninguno | `[3, 0]` |
| 2 | izq `null`, der 3 | robar = 2 + 0 + 0 = 2; noRobar = 0 + max(3,0) = 3 → `[2, 3]` |
| 1 | ninguno | `[1, 0]` |
| 3 (der de raíz) | izq `null`, der 1 | robar = 3 + 0 + 0 = 3; noRobar = 0 + max(1,0) = 1 → `[3, 1]` |
| 3 (raíz) | izq `[2,3]`, der `[3,1]` | robar = 3 + 3 + 1 = 7; noRobar = max(2,3) + max(3,1) = 6 |

Resultado: `max(7, 6) = 7`.

## 6. Complejidad

- Tiempo: O(n). Cada nodo se visita una vez.
- Espacio: O(h) por la pila de recursión, donde h es la altura del árbol (O(n) en el peor caso).
