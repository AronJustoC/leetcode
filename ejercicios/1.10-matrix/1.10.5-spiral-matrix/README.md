# 1.10.5. Spiral Matrix

**Sección:** Matrix  
**LeetCode:** [#54](https://leetcode.com/problems/spiral-matrix/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

54. Spiral Matrix

Dificultad: Medium

Dada una matriz `matrix` de m x n, devuelve todos sus elementos en orden espiral.

Ejemplo 1:
  Input: matrix = [[1,2,3],[4,5,6],[7,8,9]]
  Output: [1,2,3,6,9,8,7,4,5]

Ejemplo 2:
  Input: matrix = [[1,2,3,4],[5,6,7,8],[9,10,11,12]]
  Output: [1,2,3,4,8,12,11,10,9,5,6,7]

Restricciones:
  m == matrix.length
  n == matrix[i].length
  1 <= m, n <= 10
  -100 <= matrix[i][j] <= 100

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Cuatro límites (top, bottom, left, right) que se contraen tras recorrer cada lado.

## Complejidad

O(m·n) tiempo, O(1) espacio extra
