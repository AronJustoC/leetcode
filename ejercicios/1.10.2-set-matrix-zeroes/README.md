# 1.10.2. Set Matrix Zeroes

**Sección:** Matrix  
**LeetCode:** [#73](https://leetcode.com/problems/set-matrix-zeroes/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

73. Set Matrix Zeroes

Dificultad: Medium

Dada una matriz de enteros `matrix` de m x n, si un elemento es 0, pon toda
su fila y su columna en 0.

Debes hacerlo in-place.

Ejemplo 1:
  Input: matrix = [[1,1,1],[1,0,1],[1,1,1]]
  Output: [[1,0,1],[0,0,0],[1,0,1]]

Ejemplo 2:
  Input: matrix = [[0,1,2,0],[3,4,5,2],[1,3,1,5]]
  Output: [[0,0,0,0],[0,4,5,0],[0,3,1,0]]

Restricciones:
  m == matrix.length
  n == matrix[0].length
  1 <= m, n <= 200
  -2^31 <= matrix[i][j] <= 2^31 - 1

Follow-up:
  - Una solución directa usando O(mn) de espacio probablemente sea una mala idea.
  - Una mejora simple usa O(m + n) de espacio, pero sigue sin ser la mejor solución.
  - ¿Puedes idear una solución con espacio constante?

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Usar la primera fila y columna como marcadores; alternativa con arrays auxiliares de filas y columnas.

## Complejidad

O(m·n) tiempo, O(1) espacio
