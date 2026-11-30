# 1.3.37. Count Univalue Subtrees

## 1. Planteamiento y premisa

Dada la raíz de un árbol binario, contar los subárboles uni-valor: aquellos en los que todos los nodos tienen el mismo valor.

- Entrada: `root: TreeNode | null`. Nodos en `[0, 1000]`, valores en `[-1000, 1000]`.
- Salida: `number`.
- Un subárbol vacío no se cuenta como uni-valor.

Ejemplo: `root = [5,1,5,5,5,null,5]` → `4`.

## 2. Enfoque

DFS post-orden. Un nodo es uni-valor si:

1. Su subárbol izquierdo es uni-valor (o es vacío).
2. Su subárbol derecho es uni-valor (o es vacío).
3. Cada hijo no vacío tiene el mismo valor que el nodo.

Se calcula primero la información de los hijos y luego se decide para el nodo actual. Cada vez que un nodo cumple, se suma 1 al contador global.

Por qué funciona: la propiedad de un subárbol depende solo de que sus hijos sean uni-valor y de que coincidan con la raíz. Post-orden garantiza que el resultado de los hijos esté listo antes de decidir.

## 3. Código de referencia

```ts
import { TreeNode } from '../../../src/dataStructures/TreeNode';

export function countUnivalSubtrees(root: TreeNode | null): number {
  let count = 0;
  const isUnival = (node: TreeNode | null): boolean => {
    if (node === null) return true;
    const leftOk = isUnival(node.left);
    const rightOk = isUnival(node.right);
    if (!leftOk || !rightOk) return false;
    if (node.left !== null && node.left.val !== node.val) return false;
    if (node.right !== null && node.right.val !== node.val) return false;
    count++;
    return true;
  };
  isUnival(root);
  return count;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: importa `TreeNode`.
2. **Línea 3**: firma exportada.
3. **Línea 4**: `count` acumula los subárboles uni-valor.
4. **Línea 5**: `isUnival` devuelve si el subárbol de `node` es uni-valor y, como efecto, cuenta los que lo son.
5. **Línea 6**: un hueco es uni-valor por definición vacía; no se cuenta.
6. **Líneas 7-8**: evalúa ambos hijos antes de decidir (post-orden). Es importante no cortar antes, porque cada hijo puede sumar al contador.
7. **Línea 9**: si algún hijo no es uni-valor, el nodo tampoco lo es.
8. **Líneas 10-11**: si un hijo no nulo tiene valor distinto, el nodo no es uni-valor.
9. **Línea 12**: el nodo cumple todas las condiciones; se cuenta.
10. **Línea 13**: informa al padre que este subárbol es uni-valor.
11. **Línea 15**: lanza la recursión desde la raíz; el resultado booleano no se necesita, solo el efecto en `count`.
12. **Línea 16**: devuelve el total.

## 5. Paso a paso con ejemplo

Entrada: `root = [5,1,5,5,5,null,5]`. Árbol: 5 (izq 1 con hijos 5 y 5; der 5 con der 5).

| Nodo | `leftOk` | `rightOk` | Chequeo de valor | ¿Uni-valor? | `count` |
|---|---|---|---|---|---|
| 5 (hoja, izq de 1) | true | true | sin hijos | sí | 1 |
| 5 (hoja, der de 1) | true | true | sin hijos | sí | 2 |
| 1 | true | true | hijos 5 ≠ 1 | no | 2 |
| 5 (hoja, der del raíz) | true | true | sin hijos | sí | 3 |
| 5 (der del raíz) | true | true | hijo der 5 = 5 | sí | 4 |
| 5 (raíz) | false | true | izq no uni-valor | no | 4 |

Resultado: `4`.

## 6. Complejidad

- Tiempo: O(n). Cada nodo se visita una vez.
- Espacio: O(h) por la pila de recursión.
