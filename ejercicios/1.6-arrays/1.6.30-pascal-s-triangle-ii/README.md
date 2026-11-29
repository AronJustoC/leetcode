# 1.6.30. Pascal's Triangle II

**Sección:** Arrays  
**LeetCode:** [#119](https://leetcode.com/problems/pascals-triangle-ii/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

119. Pascal's Triangle II
Dificultad: Easy

Dado un entero `rowIndex`, devuelve la fila `rowIndex`-ésima (indexada desde 0)
del triángulo de Pascal.

En el triángulo de Pascal, cada número es la suma de los dos números
directamente encima de él.

Ejemplo 1:
  Input: rowIndex = 3
  Output: [1,3,3,1]

Ejemplo 2:
  Input: rowIndex = 0
  Output: [1]

Ejemplo 3:
  Input: rowIndex = 1
  Output: [1,1]

Restricciones:
  - 0 <= rowIndex <= 33

Follow-up: ¿Podrías optimizar tu algoritmo para usar solo O(rowIndex) de
espacio extra?

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Una sola fila actualizada de derecha a izquierda.

## Complejidad

O(k²) tiempo, O(k) espacio
