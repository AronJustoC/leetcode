# 1.3.19. Minimum Depth of Binary Tree (LeetCode #111)

## 1. Planteamiento y premisa

Dado un árbol binario, devolver el número de nodos del camino más corto desde la raíz hasta una hoja (nodo sin hijos). Árbol vacío → `0`. Hasta 10^5 nodos.

## 2. Enfoque

BFS por niveles: el primer nodo sin hijos que aparece es la hoja más cercana, por lo que su nivel es la profundidad mínima. Se puede parar en cuanto se encuentra.

Cuidado: una recursión del tipo `1 + min(izq, der)` falla cuando un nodo tiene sólo un hijo, porque el lado vacío devolvería 0 y no es una hoja. BFS evita este error porque sólo considera hojas reales.

## 3. Código de referencia

```ts
import { TreeNode } from '../../../src/dataStructures/TreeNode';

export function minDepth(root: TreeNode | null): number {
  if (root === null) {
    return 0;
  }
  const queue: TreeNode[] = [root];
  let head = 0;
  let depth = 0;
  while (head < queue.length) {
    const size = queue.length - head;
    depth++;
    for (let i = 0; i < size; i++) {
      const node = queue[head++];
      if (node.left === null && node.right === null) {
        return depth;
      }
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }
  return depth;
}
```

## 4. Explicación línea por línea

1. `if (root === null) { return 0; }`: árbol vacío tiene profundidad 0.
2. `const queue: TreeNode[] = [root];`: cola BFS con la raíz.
3. `let head = 0;`: índice del siguiente nodo pendiente (evita `shift()`).
4. `let depth = 0;`: nivel actual contado en nodos.
5. `while (head < queue.length) {`: mientras queden nodos.
6. `const size = queue.length - head;`: cantidad de nodos del nivel actual.
7. `depth++;`: entramos en un nuevo nivel; la raíz queda en profundidad 1.
8. `for (let i = 0; i < size; i++) {`: recorrer sólo este nivel.
9. `const node = queue[head++];`: siguiente nodo del nivel.
10. `if (node.left === null && node.right === null) { return depth; }`: primera hoja encontrada, por BFS es la más cercana.
11. `if (node.left) queue.push(node.left);`: encolar hijo izquierdo para el siguiente nivel.
12. `if (node.right) queue.push(node.right);`: encolar hijo derecho.
13. `return depth;`: salida de seguridad; con raíz no nula siempre se retorna antes.

## 5. Paso a paso con ejemplo

`root = [2,null,3,null,4,null,5,null,6]`. Es una cadena: 2 → 3 → 4 → 5 → 6, cada uno con sólo hijo derecho.

| Nivel (depth) | Nodos del nivel | ¿Hoja? | Cola tras procesar |
|---|---|---|---|
| 1 | 2 | no (tiene hijo der. 3) | [3] |
| 2 | 3 | no | [4] |
| 3 | 4 | no | [5] |
| 4 | 5 | no | [6] |
| 5 | 6 | **sí**, sin hijos | retorna 5 |

Resultado: `5`. Una recursión ingenua daría `1` en la raíz al tomar el lado izquierdo vacío como 0; BFS lo evita.

## 6. Complejidad

- Tiempo: O(n) en el peor caso (cuando la hoja más cercana está en el último nivel); puede parar antes.
- Espacio: O(n) en el peor caso, por la cola (el ancho del árbol).
