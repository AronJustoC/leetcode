# 1.3.18. Validate Binary Search Tree (LeetCode #98)

## 1. Planteamiento y premisa

Dada la raíz de un árbol binario, decidir si es un BST válido: en cada nodo, todo el subárbol izquierdo debe ser estrictamente menor y todo el derecho estrictamente mayor. Comprobar sólo hijos directos no basta. Hasta 10^4 nodos; valores de 32 bits.

## 2. Enfoque

Cada nodo tiene un intervalo abierto `(min, max)` que deben cumplir todos los valores de su subárbol:

- Al bajar a la izquierda, el `max` pasa a ser el valor del padre.
- Al bajar a la derecha, el `min` pasa a ser el valor del padre.

Así un valor de una rama lejana que viole una cota ancestral también se detecta. Empieza con `(-∞, +∞)`.

## 3. Código de referencia

```ts
import { TreeNode } from '../../../src/dataStructures/TreeNode';

export function isValidBST(root: TreeNode | null): boolean {
  const check = (node: TreeNode | null, min: number, max: number): boolean => {
    if (node === null) {
      return true;
    }
    if (node.val <= min || node.val >= max) {
      return false;
    }
    return check(node.left, min, node.val) && check(node.right, node.val, max);
  };
  return check(root, -Infinity, Infinity);
}
```

## 4. Explicación línea por línea

1. `const check = (node, min, max) => {`: valida el subárbol de `node` dentro del intervalo `(min, max)`.
2. `if (node === null) { return true; }`: un subárbol vacío es válido.
3. `if (node.val <= min || node.val >= max) {`: el valor debe ser estrictamente mayor que `min` y estrictamente menor que `max`.
4. `return false;`: violación de una cota.
5. `return check(node.left, min, node.val) && ...`: a la izquierda, el nuevo máximo es el valor del nodo.
6. `&& check(node.right, node.val, max);`: a la derecha, el nuevo mínimo es el valor del nodo. `&&` corta en el primer `false`.
7. `return check(root, -Infinity, Infinity);`: arrancar sin cotas.

## 5. Paso a paso con ejemplo

`root = [5,1,4,null,null,3,6]`. Árbol: 5 (izq. 1, der. 4); 4 tiene hijos 3 y 6.

| Llamada | node | (min, max) | ¿Cumple? | Acción |
|---|---|---|---|---|
| 1 | 5 | (-∞, +∞) | sí | baja a izq. con (-∞, 5) y der. con (5, +∞) |
| 2 | 1 | (-∞, 5) | sí | hojas válidas |
| 3 | 4 | (5, +∞) | **no**, 4 <= 5 | `false` |

Resultado: `false`. Se detecta en el nodo 4, aunque 3 y 6 sean locales válidos.

## 6. Complejidad

- Tiempo: O(n), cada nodo se visita como máximo una vez.
- Espacio: O(h) por la pila de recursión (O(n) en el peor caso).
