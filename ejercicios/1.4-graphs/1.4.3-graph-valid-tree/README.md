# 1.4.3. Graph Valid Tree

**Sección:** Graphs  
**LeetCode:** [#261](https://leetcode.com/problems/graph-valid-tree/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

261. Graph Valid Tree
Dificultad: Media

Tienes un grafo de `n` nodos etiquetados de `0` a `n - 1`. Se te da el entero `n`
y una lista de aristas `edges` donde `edges[i] = [ai, bi]` indica que existe una
arista no dirigida entre los nodos `ai` y `bi`.

Devuelve `true` si las aristas del grafo dado forman un árbol válido, y `false`
en caso contrario.

(Un árbol es un grafo no dirigido en el que dos vértices cualesquiera están
conectados por exactamente un camino; es decir, un grafo conexo sin ciclos.)

Ejemplo 1:
  Input: n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]
  Output: true

Ejemplo 2:
  Input: n = 5, edges = [[0,1],[1,2],[2,3],[1,3],[1,4]]
  Output: false

Restricciones:
  - 1 <= n <= 2000
  - 0 <= edges.length <= 5000
  - edges[i].length == 2
  - 0 <= ai, bi < n
  - ai != bi
  - No hay auto-bucles ni aristas repetidas.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Es árbol si tiene n-1 aristas y no tiene ciclos (Union-Find o DFS).

## Complejidad

O(n·α(n)) tiempo, O(n) espacio
