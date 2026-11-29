/**
 * 261. Graph Valid Tree
 * LeetCode: https://leetcode.com/problems/graph-valid-tree/
 * Dificultad: Media
 *
 * Tienes un grafo de `n` nodos etiquetados de `0` a `n - 1`. Se te da el entero `n`
 * y una lista de aristas `edges` donde `edges[i] = [ai, bi]` indica que existe una
 * arista no dirigida entre los nodos `ai` y `bi`.
 *
 * Devuelve `true` si las aristas del grafo dado forman un árbol válido, y `false`
 * en caso contrario.
 *
 * (Un árbol es un grafo no dirigido en el que dos vértices cualesquiera están
 * conectados por exactamente un camino; es decir, un grafo conexo sin ciclos.)
 *
 * Ejemplo 1:
 *   Input: n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]
 *   Output: true
 *
 * Ejemplo 2:
 *   Input: n = 5, edges = [[0,1],[1,2],[2,3],[1,3],[1,4]]
 *   Output: false
 *
 * Restricciones:
 *   - 1 <= n <= 2000
 *   - 0 <= edges.length <= 5000
 *   - edges[i].length == 2
 *   - 0 <= ai, bi < n
 *   - ai != bi
 *   - No hay auto-bucles ni aristas repetidas.
 */
export function validTree(n: number, edges: number[][]): boolean {
  // TODO: escribe tu solución aquí
  void [n, edges];
  throw new Error('Not implemented');
}
