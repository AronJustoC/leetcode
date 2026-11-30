# 1.3.17. Binary Tree Level Order Traversal (LeetCode #102)

## 1. Planteamiento y premisa

Dada la raíz de un árbol binario, devolver los valores agrupados por nivel, de izquierda a derecha. Árbol vacío → `[]`. Hasta 2000 nodos.

## 2. Enfoque

BFS con una cola FIFO. Para separar niveles, al inicio de cada iteración se fija el tamaño de la cola: esos son exactamente los nodos del nivel actual. Se procesan ese número de nodos y se encolan sus hijos, que forman el siguiente nivel.

## 3. Código de referencia

```ts
import { TreeNode } from '../../../src/dataStructures/TreeNode';

export function levelOrder(root: TreeNode | null): number[][] {
  const result: number[][] = [];
  if (root === null) {
    return result;
  }
  const queue: TreeNode[] = [root];
  let head = 0;
  while (head < queue.length) {
    const size = queue.length - head;
    const level: number[] = [];
    for (let i = 0; i < size; i++) {
      const node = queue[head++];
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    result.push(level);
  }
  return result;
}
```

## 4. Explicación línea por línea

1. `const result: number[][] = [];`: lista de niveles.
2. `if (root === null) { return result; }`: árbol vacío devuelve `[]`.
3. `const queue: TreeNode[] = [root];`: cola inicial con la raíz.
4. `let head = 0;`: índice del primer elemento pendiente (evita `shift()`, que es O(n)).
5. `while (head < queue.length) {`: mientras queden nodos pendientes.
6. `const size = queue.length - head;`: número de nodos del nivel actual, fijado antes de encolar hijos.
7. `const level: number[] = [];`: valores del nivel.
8. `for (let i = 0; i < size; i++) {`: procesar sólo los `size` nodos de este nivel.
9. `const node = queue[head++];`: tomar el siguiente pendiente y avanzar el índice.
10. `level.push(node.val);`: guardar el valor.
11. `if (node.left) queue.push(node.left);`: encolar hijo izquierdo para el siguiente nivel.
12. `if (node.right) queue.push(node.right);`: encolar hijo derecho.
13. `result.push(level);`: añadir el nivel completo.

## 5. Paso a paso con ejemplo

`root = [3,9,20,null,null,15,7]`.

| Iteración | head (antes) | size | Procesados | level | Cola al final |
|---|---|---|---|---|---|
| 1 | 0 | 1 | 3 | [3] | [3, 9, 20] |
| 2 | 1 | 2 | 9, 20 | [9, 20] | [3, 9, 20, 15, 7] |
| 3 | 3 | 2 | 15, 7 | [15, 7] | (sin hijos, fin) |

Resultado: `[[3],[9,20],[15,7]]`.

## 6. Complejidad

- Tiempo: O(n), cada nodo se encola y se procesa una vez.
- Espacio: O(n), la cola acumula todos los nodos visitados (con el índice de cabeza no se liberan); en un árbol completo el ancho máximo es de unos n/2 nodos.
