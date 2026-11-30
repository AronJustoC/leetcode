# 1.3.15. Path Sum (LeetCode #112)

## 1. Planteamiento y premisa

Dada la raíz `root` y un `targetSum`, decidir si existe un camino desde la raíz hasta una hoja (nodo sin hijos) cuya suma sea `targetSum`. Árbol vacío → `false`.

Restricciones relevantes:
- Hasta 5000 nodos; valores entre -1000 y 1000.

## 2. Enfoque

DFS descontando: se resta el valor de cada nodo del objetivo restante. Al llegar a una hoja, el camino cumple si el resto es exactamente 0. Así no hace falta acumular la suma por separado.

Caso especial: un nodo con un solo hijo no es hoja, por lo que no debe evaluarse como fin de camino.

## 3. Código de referencia

```ts
import { TreeNode } from '../../../src/dataStructures/TreeNode';

export function hasPathSum(root: TreeNode | null, targetSum: number): boolean {
  if (root === null) {
    return false;
  }
  const rest = targetSum - root.val;
  if (root.left === null && root.right === null) {
    return rest === 0;
  }
  return hasPathSum(root.left, rest) || hasPathSum(root.right, rest);
}
```

## 4. Explicación línea por línea

1. `import { TreeNode } ...`: tipo del nodo.
2. `export function hasPathSum(...)`: firma del ejercicio.
3. `if (root === null) {`: árbol vacío o rama que se acabó sin llegar a hoja.
4. `return false;`: no hay camino en esa rama.
5. `const rest = targetSum - root.val;`: lo que falta por sumar tras este nodo.
6. `if (root.left === null && root.right === null) {`: el nodo es hoja.
7. `return rest === 0;`: en una hoja, el camino cumple solo si el resto es 0.
8. `return hasPathSum(root.left, rest) || hasPathSum(root.right, rest);`: basta con que una de las dos ramas cumpla; `||` corta si la primera ya da `true`.

## 5. Paso a paso con ejemplo

`root = [1,2,3]`, `targetSum = 5`. Caminos: 1→2 (3) y 1→3 (4). Ninguno suma 5.

1. Llamada en `1`: `rest = 5 - 1 = 4`. No es hoja. Baja.
2. Llamada en `2` con `targetSum = 4`: `rest = 4 - 2 = 2`. Hoja, `rest !== 0` → `false`.
3. Llamada en `3` con `targetSum = 4`: `rest = 4 - 3 = 1`. Hoja, `rest !== 0` → `false`.
4. Resultado de la raíz: `false || false` = `false`.

Con `targetSum = 3` en el mismo árbol: en `2` (`targetSum = 2`), `rest = 0` → `true`, y la raíz devuelve `true`.

## 6. Complejidad

- Tiempo: O(n), cada nodo se visita una vez en el peor caso.
- Espacio: O(h) por la pila de recursión (O(n) si el árbol está degenerado).
