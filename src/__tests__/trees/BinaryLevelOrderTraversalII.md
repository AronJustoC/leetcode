# 1.3.26. Binary Level Order Traversal II (LeetCode #107)

## 1. Planteamiento y premisa

Dada la raíz de un árbol binario (0 a 2000 nodos), devolver los valores agrupados por nivel, de izquierda a derecha, pero con el nivel más profundo primero (de la hoja a la raíz). Valores entre -1000 y 1000.

## 2. Enfoque

BFS por niveles: se procesa una "frontera" completa por iteración, guardando los valores de ese nivel y preparando la frontera siguiente. Al final se invierte la lista de niveles.

Por qué funciona: BFS produce los niveles en orden de arriba hacia abajo; invertir ese arreglo da el orden pedido sin cambiar el orden interno de cada nivel.

## 3. Código de referencia

```ts
export function levelOrderBottom(root: TreeNode | null): number[][] {
  const levels: number[][] = [];
  let queue: TreeNode[] = root === null ? [] : [root];
  while (queue.length > 0) {
    const level: number[] = [];
    const next: TreeNode[] = [];
    for (const node of queue) {
      level.push(node.val);
      if (node.left !== null) next.push(node.left);
      if (node.right !== null) next.push(node.right);
    }
    levels.push(level);
    queue = next;
  }
  return levels.reverse();
}
```

## 4. Explicación línea por línea

1. **Línea 2**: lista de niveles, en orden de arriba hacia abajo mientras se construye.
2. **Línea 3**: frontera inicial: la raíz, o vacía si el árbol está vacío.
3. **Línea 4**: se repite mientras haya nodos en la frontera.
4. **Línea 5**: valores de este nivel.
5. **Línea 6**: frontera del siguiente nivel.
6. **Línea 7**: recorre todos los nodos del nivel actual, de izquierda a derecha.
7. **Línea 8**: guarda el valor.
8. **Línea 9-10**: encola los hijos (izquierdo primero para mantener el orden).
9. **Línea 12**: guarda el nivel completo.
10. **Línea 13**: la siguiente frontera pasa a ser la actual.
11. **Línea 15**: invierte para que la hoja (nivel más profundo) quede primero.

## 5. Paso a paso con ejemplo

Entrada: `root = [3,9,20,null,null,15,7]`. Árbol: 3 (izq 9, der 20); 20 (izq 15, der 7).

| Iteración | `queue` (entrada) | `level` | `next` | `levels` |
|---|---|---|---|---|
| 1 | [3] | [3] | [9,20] | [[3]] |
| 2 | [9,20] | [9,20] | [15,7] | [[3],[9,20]] |
| 3 | [15,7] | [15,7] | [] | [[3],[9,20],[15,7]] |

Fin de bucle. Invertir: `[[15,7],[9,20],[3]]`.

## 6. Complejidad

- **Tiempo**: O(n). Cada nodo entra y sale de la cola una vez; invertir la lista de niveles es O(n).
- **Espacio**: O(n) para la salida y la frontera (el ancho máximo del árbol es ≤ n).
