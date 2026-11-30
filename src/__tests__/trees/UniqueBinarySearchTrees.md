# 1.3.13. Unique Binary Search Trees (LeetCode #96)

## 1. Planteamiento y premisa

Dado `n` (1 ≤ n ≤ 19), contar cuántos BST estructuralmente distintos tienen exactamente `n` nodos con valores 1..n. Se cuenta la forma, no los valores concretos.

## 2. Enfoque

Al elegir `i` (1..n) como raíz, los valores menores (1..i-1) forman el subárbol izquierdo y los mayores (i+1..n) el derecho. Ambas mitades son BST independientes, así que su número de formas se multiplica:

- `G(0) = 1` (árbol vacío).
- `G(n) = Σ G(i-1) · G(n-i)` para i = 1..n.

Esta es la recurrencia de los números de Catalan. Se resuelve de abajo hacia arriba y reutilizando resultados ya calculados.

## 3. Código de referencia

```ts
export function numTrees(n: number): number {
  const G: number[] = new Array(n + 1).fill(0);
  G[0] = 1;
  for (let nodes = 1; nodes <= n; nodes++) {
    for (let root = 1; root <= nodes; root++) {
      G[nodes] += G[root - 1] * G[nodes - root];
    }
  }
  return G[n];
}
```

## 4. Explicación línea por línea

1. `export function numTrees(n: number): number {`: firma del ejercicio.
2. `const G: number[] = new Array(n + 1).fill(0);`: tabla `G` de tamaño n+1 (índices 0..n) inicializada en 0.
3. `G[0] = 1;`: caso base, un único árbol vacío.
4. `for (let nodes = 1; nodes <= n; nodes++) {`: calcular G para tamaños crecientes.
5. `for (let root = 1; root <= nodes; root++) {`: probar cada valor como raíz.
6. `G[nodes] += G[root - 1] * G[nodes - root];`: izquierda tiene `root-1` nodos, derecha `nodes-root`; se multiplican las combinaciones y se suman.
7. `return G[n];`: total para n nodos.

## 5. Paso a paso con ejemplo

`n = 3`. Estado inicial: `G = [1, 0, 0, 0]`.

- `nodes = 1`: root=1 → G[0]·G[0] = 1. Estado: `G = [1, 1, 0, 0]`.
- `nodes = 2`: root=1 → G[0]·G[1] = 1; root=2 → G[1]·G[0] = 1. Estado: `G = [1, 1, 2, 0]`.
- `nodes = 3`:
  - root=1 → G[0]·G[2] = 2
  - root=2 → G[1]·G[1] = 1
  - root=3 → G[2]·G[0] = 2
  - total = 5. Estado: `G = [1, 1, 2, 5]`.

Resultado: `5`.

## 6. Complejidad

- Tiempo: O(n²), dos bucles anidados.
- Espacio: O(n) por la tabla `G`.
