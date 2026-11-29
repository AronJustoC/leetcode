# 1.3.13. Unique Binary Search Trees

**Sección:** Trees  
**LeetCode:** [#96](https://leetcode.com/problems/unique-binary-search-trees/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

96. Unique Binary Search Trees
Dificultad: Media

Dado un entero `n`, devuelve el número de BSTs (árboles binarios de búsqueda)
estructuralmente únicos que tienen exactamente `n` nodos con valores únicos
de 1 a n.

Ejemplo 1:
  Input: n = 3
  Output: 5

Ejemplo 2:
  Input: n = 1
  Output: 1

Restricciones:
  - 1 <= n <= 19

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Programación dinámica con números de Catalan: G(n) = suma de G(i-1)·G(n-i).

## Complejidad

O(n²) tiempo, O(n) espacio
