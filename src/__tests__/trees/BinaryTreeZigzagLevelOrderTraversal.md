# 1.3.31. Binary Tree Zigzag Level Order Traversal

## 1. Planteamiento y premisa

Dada la raíz `root` de un árbol binario, devolver los valores por niveles, alternando el sentido: nivel 0 de izquierda a derecha, nivel 1 de derecha a izquierda, y así sucesivamente.

- Entrada: `root: TreeNode | null`. Nodos en `[0, 2000]`, valores en `[-100, 100]`.
- Salida: `number[][]`. Si el árbol está vacío, `[]`.
- Restricción implícita: el orden dentro de cada nivel importa.

Ejemplo: `root = [3,9,20,null,null,15,7]` → `[[3],[20,9],[15,7]]`.

## 2. Enfoque

Es un BFS por niveles normal. Se recoge cada nivel de izquierda a derecha y, en los niveles impares, se invierte el arreglo antes de guardarlo. El BFS siempre genera el nivel en orden natural, así que invertir es lo único que cambia el zigzag.

Por qué funciona: cada nivel es una lista completa generada en orden izquierda→derecha. Revertirla en niveles impares produce exactamente el sentido pedido, sin tocar la cola ni el orden de encolado.

## 3. Código de referencia

```ts
import { TreeNode } from '../../../src/dataStructures/TreeNode';

export function zigzagLevelOrder(root: TreeNode | null): number[][] {
  const result: number[][] = [];
  if (root === null) return result;
  let queue: TreeNode[] = [root];
  let leftToRight = true;
  while (queue.length > 0) {
    const level: number[] = [];
    const next: TreeNode[] = [];
    for (const node of queue) {
      level.push(node.val);
      if (node.left !== null) next.push(node.left);
      if (node.right !== null) next.push(node.right);
    }
    result.push(leftToRight ? level : level.reverse());
    leftToRight = !leftToRight;
    queue = next;
  }
  return result;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: importa `TreeNode` desde `src/dataStructures`.
2. **Línea 3**: firma exportada; recibe la raíz y devuelve la matriz de niveles.
3. **Línea 4**: `result` acumula los niveles ya ordenados.
4. **Línea 5**: árbol vacío → devuelve `[]` de inmediato.
5. **Línea 6**: `queue` es la frontera del BFS; arranca con la raíz.
6. **Línea 7**: bandera del sentido del nivel actual; `true` = izquierda a derecha.
7. **Línea 8**: bucle por niveles; corre mientras haya nodos en la frontera.
8. **Línea 9**: `level` guarda los valores del nivel actual.
9. **Línea 10**: `next` es la frontera del nivel siguiente.
10. **Línea 11**: recorre todos los nodos del nivel actual en orden natural.
11. **Línea 12**: registra el valor del nodo.
12. **Líneas 13-14**: encola hijos izquierdo y derecho (en ese orden) para el siguiente nivel.
13. **Línea 16**: si el sentido es izquierda→derecha guarda `level`; si no, lo invierte con `reverse()` (que muta el arreglo, aceptable aquí porque `level` es local).
14. **Línea 17**: alterna la bandera para el siguiente nivel.
15. **Línea 18**: la frontera pasa a ser el nivel recién procesado en `next`.
16. **Línea 20**: al vaciarse la cola, devuelve todos los niveles.

## 5. Paso a paso con ejemplo

Entrada: `root = [3,9,20,null,null,15,7]`.

| Paso | `queue` (entrada) | `leftToRight` | `level` | `next` | `result` |
|---|---|---|---|---|---|
| Inicio | `[3]` | `true` | - | - | `[]` |
| Nivel 0 | `[3]` | `true` | `[3]` | `[9,20]` | `[[3]]` |
| Cambio | `[9,20]` | `false` | - | - | `[[3]]` |
| Nivel 1 | `[9,20]` | `false` | `[9,20]` → reverse → `[20,9]` | `[15,7]` | `[[3],[20,9]]` |
| Cambio | `[15,7]` | `true` | - | - | `[[3],[20,9]]` |
| Nivel 2 | `[15,7]` | `true` | `[15,7]` | `[]` | `[[3],[20,9],[15,7]]` |
| Fin | `[]` | - | - | - | `[[3],[20,9],[15,7]]` |

## 6. Complejidad

- Tiempo: O(n). Cada nodo se encola y se visita una vez.
- Espacio: O(n). La frontera máxima es el ancho del árbol (hasta ~n/2 nodos) más el resultado.
