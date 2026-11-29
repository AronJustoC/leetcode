# 1.4.5. Number of Islands

**Sección:** Graphs  
**LeetCode:** [#200](https://leetcode.com/problems/number-of-islands/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

200. Number of Islands
Dificultad: Media

Dada una matriz binaria `grid` de `m x n` que representa un mapa de `'1'` (tierra)
y `'0'` (agua), devuelve el número de islas.

Una isla está rodeada de agua y se forma conectando tierras adyacentes en
horizontal o vertical. Puedes asumir que los cuatro bordes de la matriz están
rodeados de agua.

Ejemplo 1:
  Input: grid = [
    ["1","1","1","1","0"],
    ["1","1","0","1","0"],
    ["1","1","0","0","0"],
    ["0","0","0","0","0"]
  ]
  Output: 1

Ejemplo 2:
  Input: grid = [
    ["1","1","0","0","0"],
    ["1","1","0","0","0"],
    ["0","0","1","0","0"],
    ["0","0","0","1","1"]
  ]
  Output: 3

Restricciones:
  - m == grid.length
  - n == grid[i].length
  - 1 <= m, n <= 300
  - grid[i][j] es '0' o '1'.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Recorrer la grilla; al encontrar tierra sin visitar se cuenta una isla y se hunde con DFS o BFS.

## Complejidad

O(m·n) tiempo, O(m·n) espacio peor caso
