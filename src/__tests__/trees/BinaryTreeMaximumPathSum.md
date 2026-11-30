# 1.3.16. Binary Tree Maximum Path Sum (LeetCode #124)

## 1. Planteamiento y premisa

Dada la raíz de un árbol binario, devolver la máxima suma de un camino no vacío. Un camino es una secuencia de nodos conectados por aristas, sin repetir nodos, y no necesita pasar por la raíz. Valores entre -1000 y 1000, hasta 3·10^4 nodos.

## 2. Enfoque

Hay dos cantidades distintas por nodo:

- **Ganancia hacia arriba** (`gain`): la mejor suma de un camino que empieza en el nodo y baja por un solo lado. Es la que puede extenderse hacia el padre.
- **Mejor camino en el nodo**: puede usar izquierda + nodo + derecha, pero entonces no puede subir al padre. Se guarda en una variable global.

Las ramas con ganancia negativa se descartan (se toman como 0) porque sólo restan.

## 3. Código de referencia

```ts
import { TreeNode } from '../../../src/dataStructures/TreeNode';

export function maxPathSum(root: TreeNode | null): number {
  let best = -Infinity;

  const gain = (node: TreeNode | null): number => {
    if (node === null) {
      return 0;
    }
    const left = Math.max(gain(node.left), 0);
    const right = Math.max(gain(node.right), 0);
    best = Math.max(best, node.val + left + right);
    return node.val + Math.max(left, right);
  };

  gain(root);
  return best;
}
```

## 4. Explicación línea por línea

1. `let best = -Infinity;`: mejor suma encontrada; `-Infinity` asegura que valores negativos se aceptan (el camino no puede ser vacío).
2. `const gain = (node) => {`: calcula la ganancia hacia arriba y actualiza `best` como efecto.
3. `if (node === null) { return 0; }`: un subárbol vacío aporta 0 (no conviene tomarlo).
4. `const left = Math.max(gain(node.left), 0);`: ganancia de la izquierda, descartando si es negativa.
5. `const right = Math.max(gain(node.right), 0);`: igual para la derecha.
6. `best = Math.max(best, node.val + left + right);`: el mejor camino que pasa por este nodo como cúspide usa ambos lados.
7. `return node.val + Math.max(left, right);`: al subir al padre sólo se puede continuar por un lado.
8. `gain(root); return best;`: calcula desde la raíz y devuelve el máximo global.

## 5. Paso a paso con ejemplo

`root = [-10,9,20,null,null,15,7]`.

Árbol: `-10` (izq. 9, der. 20), `20` (izq. 15, der. 7).

1. `gain(9)`: hojas sin hijos → left=right=0. `best = max(-Inf, 9) = 9`. Devuelve `9`.
2. `gain(15)`: `best = max(9, 15) = 15`. Devuelve `15`.
3. `gain(7)`: `best = max(15, 7) = 15`. Devuelve `7`.
4. `gain(20)`: left = max(15,0) = 15; right = max(7,0) = 7. `best = max(15, 20+15+7) = 42`. Devuelve `20 + max(15,7) = 35`.
5. `gain(-10)`: left = max(9,0) = 9; right = max(35,0) = 35. `best = max(42, -10+9+35) = 42`. Devuelve `-10 + 35 = 25`.

Resultado: `42`, camino 15 → 20 → 7.

## 6. Complejidad

- Tiempo: O(n), cada nodo se procesa una vez.
- Espacio: O(h) por la pila de recursión (O(n) en el peor caso).
