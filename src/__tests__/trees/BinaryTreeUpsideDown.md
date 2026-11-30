# 1.3.36. Binary Tree Upside Down

## 1. Planteamiento y premisa

Dada la raíz de un árbol binario, darle la vuelta: el hijo izquierdo se vuelve la nueva raíz, la raíz original pasa a ser hijo derecho y el hijo derecho original pasa a ser hijo izquierdo. Se aplica nivel por nivel. Devolver la nueva raíz.

- Restricciones dadas: cada nodo derecho tiene un hermano izquierdo y no tiene hijos. Nodos en `[0, 10]`.
- Entrada: `root: TreeNode | null`. Salida: `TreeNode | null`.

Ejemplo: `root = [1,2,3,4,5]` → `[4,5,2,null,null,3,1]`.

## 2. Enfoque

Recursión post-orden: primero se voltea el subárbol izquierdo, que devuelve la nueva raíz de toda la rama. Luego, en el nivel actual, se reconectan tres punteros:

- `left.left = root.right` (el hermano derecho pasa a ser hijo izquierdo).
- `left.right = root` (la raíz actual pasa a ser hijo derecho).
- Se limpian `root.left` y `root.right`.

Por qué funciona: la garantía del enunciado hace que el hijo izquierdo y el derecho sean hermanos sin hijos en la parte inferior, así que cada nivel se reduce a reasignar esos punteros. La raíz nueva es siempre la hoja más a la izquierda, que la recursión devuelve sin cambios.

## 3. Código de referencia

```ts
import { TreeNode } from '../../../src/dataStructures/TreeNode';

export function upsideDownBinaryTree(root: TreeNode | null): TreeNode | null {
  if (root === null || root.left === null) return root;
  const newRoot = upsideDownBinaryTree(root.left);
  root.left.left = root.right;
  root.left.right = root;
  root.left = null;
  root.right = null;
  return newRoot;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: importa `TreeNode`.
2. **Línea 3**: firma exportada.
3. **Línea 4**: caso base; árbol vacío o sin hijo izquierdo. Ese nodo ya es la raíz de la rama invertida.
4. **Línea 5**: voltea primero el subárbol izquierdo; `newRoot` es la hoja más a la izquierda, la raíz final.
5. **Línea 6**: el hermano derecho (`root.right`) pasa a ser hijo izquierdo del nodo que ahora es raíz del nivel (`root.left`). Se hace antes de tocar `root.left`.
6. **Línea 7**: la raíz actual pasa a ser hijo derecho de `root.left`.
7. **Línea 8**: `root` ya no tiene hijo izquierdo (su antiguo hijo ahora es la raíz de ese nivel).
8. **Línea 9**: `root` ya no tiene hijo derecho (se movió a la izquierda del nuevo nodo).
9. **Línea 10**: devuelve la raíz nueva, sin cambios en toda la recursión.

## 5. Paso a paso con ejemplo

Entrada: `root = [1,2,3,4,5]`. Árbol: 1 (izq 2 con hijos 4 y 5; der 3).

| Llamada | `root` | `root.left` | Acción | Resultado de la llamada |
|---|---|---|---|---|
| `f(1)` | 1 | 2 | llama `f(2)` | - |
| `f(2)` | 2 | 4 | llama `f(4)` | - |
| `f(4)` | 4 | `null` | caso base | devuelve 4 |
| vuelve a `f(2)` | 2 | 4 | `4.left = 5`, `4.right = 2`, `2.left = null`, `2.right = null` | devuelve 4 |
| vuelve a `f(1)` | 1 | 2 | `2.left = 3`, `2.right = 1`, `1.left = null`, `1.right = null` | devuelve 4 |

Estructura final: 4 (izq 5, der 2); 2 (izq 3, der 1). Serializada: `[4,5,2,null,null,3,1]`.

## 6. Complejidad

- Tiempo: O(n). Cada nodo se procesa una vez.
- Espacio: O(h) por la recursión (pila de llamadas).
