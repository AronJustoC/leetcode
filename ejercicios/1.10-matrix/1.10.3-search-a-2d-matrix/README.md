# 1.10.3. Search a 2D Matrix

**Sección:** Matrix  
**LeetCode:** [#74](https://leetcode.com/problems/search-a-2d-matrix/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

74. Search a 2D Matrix

Dificultad: Medium

Se te da una matriz de enteros `matrix` de m x n con las siguientes dos propiedades:
  - Cada fila está ordenada de forma no decreciente.
  - El primer entero de cada fila es mayor que el último entero de la fila anterior.

Dado un entero `target`, devuelve `true` si `target` está en `matrix` o `false` en caso contrario.

Debes escribir una solución con complejidad de tiempo O(log(m * n)).

Ejemplo 1:
  Input: matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3
  Output: true

Ejemplo 2:
  Input: matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 13
  Output: false

Restricciones:
  m == matrix.length
  n == matrix[i].length
  1 <= m, n <= 100
  -10^4 <= matrix[i][j], target <= 10^4

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Tratar la matriz como un arreglo ordenado aplanado: búsqueda binaria con índice mid convertido a fila y columna.

## Complejidad

O(log(m·n)) tiempo, O(1) espacio
