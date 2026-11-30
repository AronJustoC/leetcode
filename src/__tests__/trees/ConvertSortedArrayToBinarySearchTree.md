# 1.3.20. Convert Sorted Array to Binary Search Tree (LeetCode #108)

## 1. Planteamiento y premisa

Dado un arreglo `nums` estrictamente creciente, construir un BST balanceado en altura con esos valores. Hay varias respuestas válidas. Restricciones: 1 ≤ longitud ≤ 10^4; valores entre -10^4 y 10^4.

## 2. Enfoque

Para tener altura balanceada, la raíz debe ser el elemento central: así cada mitad tiene a lo sumo una diferencia de un elemento con la otra. Recursivamente:

- El punto medio del rango `[lo, hi]` es la raíz.
- Lo que queda a la izquierda del medio forma el subárbol izquierdo; lo de la derecha, el derecho.

Como el arreglo está ordenado, la propiedad BST se cumple automáticamente.

## 3. Código de referencia

```ts
import { TreeNode } from '../../../src/dataStructures/TreeNode';

export function sortedArrayToBST(nums: number[]): TreeNode | null {
  const build = (lo: number, hi: number): TreeNode | null => {
    if (lo > hi) {
      return null;
    }
    const mid = Math.floor((lo + hi) / 2);
    return new TreeNode(nums[mid], build(lo, mid - 1), build(mid + 1, hi));
  };
  return build(0, nums.length - 1);
}
```

## 4. Explicación línea por línea

1. `const build = (lo, hi) => {`: construye el subárbol con los índices `lo..hi` de `nums`.
2. `if (lo > hi) { return null; }`: rango vacío, sin nodo.
3. `const mid = Math.floor((lo + hi) / 2);`: índice central; `Math.floor` fija la mitad hacia abajo si el tamaño es par.
4. `return new TreeNode(nums[mid], ...)`: el valor central es la raíz del subárbol.
5. `build(lo, mid - 1)`: construye el subárbol izquierdo con la mitad menor.
6. `build(mid + 1, hi)`: construye el subárbol derecho con la mitad mayor.
7. `return build(0, nums.length - 1);`: arranca con todo el arreglo.

## 5. Paso a paso con ejemplo

`nums = [-10,-3,0,5,9]`, índices 0..4.

1. `build(0,4)`: mid = 2 → raíz `0`.
2. Izquierda `build(0,1)`: mid = 0 → nodo `-10`; a su derecha `build(1,1)` → `-3`.
3. Derecha `build(3,4)`: mid = 3 → nodo `5`; a su derecha `build(4,4)` → `9`.

Árbol resultante: `0` (izq. `-10` con der. `-3`; der. `5` con der. `9`).

Altura de cada hoja: 2 en ambos lados, por lo que está balanceado. Es una respuesta válida, aunque distinta de la del enunciado.

## 6. Complejidad

- Tiempo: O(n), cada elemento se convierte en un nodo una vez.
- Espacio: O(log n) de pila (altura del árbol balanceado), sin contar el árbol de salida de O(n).
