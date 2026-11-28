# 1.6.29. Pascal's Triangle

**Sección:** Arrays  
**LeetCode:** [#118](https://leetcode.com/problems/pascals-triangle/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

118. Pascal's Triangle
Dificultad: Easy

Dado un entero `numRows`, devuelve las primeras `numRows` filas del triángulo
de Pascal.

En el triángulo de Pascal, cada número es la suma de los dos números
directamente encima de él.

Ejemplo 1:
  Input: numRows = 5
  Output: [[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]

Ejemplo 2:
  Input: numRows = 1
  Output: [[1]]

Restricciones:
  - 1 <= numRows <= 30

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Cada fila sale de la anterior sumando pares adyacentes, con bordes en 1.

## Complejidad

O(n²) tiempo, O(n²) espacio de salida
