# 1.3.14. Unique Binary Search Trees II (LeetCode #95)

## 1. Planteamiento y premisa

Dado `n` (1 ≤ n ≤ 8), devolver todos los BST estructuralmente únicos con valores 1..n. Puede devolverse en cualquier orden.

## 2. Enfoque

Igual que el conteo (ejercicio 1.3.13), pero construyendo los árboles. Para un rango de valores `[start, end]`:

- Probar cada `i` en el rango como raíz.
- Generar todos los subárboles izquierdos con `[start, i-1]` y todos los derechos con `[i+1, end]`.
- Combinar cada izquierdo con cada derecho bajo la raíz `i`.

Un rango vacío (`start > end`) devuelve `[null]`: así el combinado produce hojas correctamente. Los subárboles se pueden compartir entre combinaciones porque no se modifican.

## 3. Código de referencia

```ts
import { TreeNode } from '../../../src/dataStructures/TreeNode';

export function generateTrees(n: number): Array<TreeNode | null> {
  const build = (start: number, end: number): Array<TreeNode | null> => {
    if (start > end) {
      return [null];
    }
    const trees: Array<TreeNode | null> = [];
    for (let i = start; i <= end; i++) {
      for (const left of build(start, i - 1)) {
        for (const right of build(i + 1, end)) {
          trees.push(new TreeNode(i, left, right));
        }
      }
    }
    return trees;
  };
  return build(1, n);
}
```

## 4. Explicación línea por línea

1. `const build = (start, end) => {`: función recursiva que genera todos los BST con valores `start..end`.
2. `if (start > end) {`: rango vacío.
3. `return [null];`: un subárbol vacío es una opción válida; evita que el producto cartesiano sea vacío.
4. `const trees = [];`: acumulador de resultados.
5. `for (let i = start; i <= end; i++) {`: cada valor del rango como raíz.
6. `for (const left of build(start, i - 1)) {`: todos los subárboles izquierdos posibles.
7. `for (const right of build(i + 1, end)) {`: todos los derechos posibles.
8. `trees.push(new TreeNode(i, left, right));`: un árbol nuevo por cada combinación; los hijos se reutilizan (son inmutables aquí).
9. `return trees;`: lista de árboles del rango.
10. `return build(1, n);`: punto de entrada con el rango completo.

## 5. Paso a paso con ejemplo

`n = 2`.

- `build(1,2)`:
  - i=1 (raíz 1): izquierdo = `build(1,0)` = `[null]`; derecho = `build(2,2)`.
    - `build(2,2)`: i=2 → izquierdo `[null]`, derecho `[null]` → árbol `[2]`. Devuelve `[ [2] ]`.
    - Combinación: árbol `1` con derecho `2`.
  - i=2 (raíz 2): izquierdo = `build(1,1)` = `[ [1] ]`; derecho = `[null]`.
    - Combinación: árbol `2` con izquierdo `1`.
- Resultado: 2 árboles, `[1,null,2]` y `[2,1]`.

## 6. Complejidad

- Tiempo: proporcional al número de árboles generados, Catalan(n) (para n=8 son 1430), multiplicado por el trabajo de construcción.
- Espacio: O(Catalan(n)) para la salida; O(n) de pila de recursión.
