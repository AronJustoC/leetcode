/**
 * 323. Number of Connected Components in an Undirected Graph
 * LeetCode: https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/
 * Dificultad: Media
 *
 * Tienes un grafo de `n` nodos etiquetados de `0` a `n - 1`. Se te da el entero `n`
 * y un arreglo `edges` donde `edges[i] = [ai, bi]` indica que existe una arista no
 * dirigida entre `ai` y `bi` en el grafo.
 *
 * Devuelve el número de componentes conexas del grafo.
 *
 * Ejemplo 1:
 *   Input: n = 5, edges = [[0,1],[1,2],[3,4]]
 *   Output: 2
 *   Explicación: {0,1,2} y {3,4} forman dos componentes.
 *
 * Ejemplo 2:
 *   Input: n = 5, edges = [[0,1],[1,2],[2,3],[3,4]]
 *   Output: 1
 *
 * Restricciones:
 *   - 1 <= n <= 2000
 *   - 1 <= edges.length <= 5000
 *   - edges[i].length == 2
 *   - 0 <= ai <= bi < n
 *   - ai != bi
 *   - No hay aristas repetidas.
 */
export function countComponents(n: number, edges: number[][]): number {
  // TODO: escribe tu solución aquí
  void [n, edges];
  throw new Error('Not implemented');
}
