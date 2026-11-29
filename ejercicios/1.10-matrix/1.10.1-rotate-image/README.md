# 1.10.1. Rotate Image

**Sección:** Matrix  
**LeetCode:** [#48](https://leetcode.com/problems/rotate-image/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

48. Rotate Image

Dificultad: Medium

Se te da una matriz 2D de n x n que representa una imagen. Rota la imagen
90 grados (en sentido horario).

Debes rotar la imagen in-place, es decir, debes modificar directamente la
matriz de entrada. NO reserves otra matriz 2D para hacer la rotación.

Ejemplo 1:
  Input: matrix = [[1,2,3],[4,5,6],[7,8,9]]
  Output: [[7,4,1],[8,5,2],[9,6,3]]

Ejemplo 2:
  Input: matrix = [[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]
  Output: [[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]

Restricciones:
  n == matrix.length == matrix[i].length
  1 <= n <= 20
  -1000 <= matrix[i][j] <= 1000

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Transponer la matriz y luego invertir cada fila, in-place.

## Complejidad

O(n²) tiempo, O(1) espacio
