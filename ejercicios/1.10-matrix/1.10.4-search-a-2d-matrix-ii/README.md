# 1.10.4. Search a 2D Matrix II

**Sección:** Matrix  
**LeetCode:** [#240](https://leetcode.com/problems/search-a-2d-matrix-ii/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

240. Search a 2D Matrix II

Dificultad: Medium

Escribe un algoritmo eficiente que busque un valor `target` en una matriz de
enteros `matrix` de m x n. Esta matriz tiene las siguientes propiedades:
  - Los enteros de cada fila están ordenados de forma ascendente de izquierda a derecha.
  - Los enteros de cada columna están ordenados de forma ascendente de arriba a abajo.

Ejemplo 1:
  Input: matrix = [[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]], target = 5
  Output: true

Ejemplo 2:
  Input: matrix = [[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]], target = 20
  Output: false

Restricciones:
  m == matrix.length
  n == matrix[i].length
  1 <= n, m <= 300
  -10^9 <= matrix[i][j] <= 10^9
  Todos los enteros de cada fila están ordenados de forma ascendente.
  Todos los enteros de cada columna están ordenados de forma ascendente.
  -10^9 <= target <= 10^9

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Empezar en la esquina superior derecha: a la izquierda si el valor es mayor, abajo si es menor.

## Complejidad

O(m+n) tiempo, O(1) espacio
