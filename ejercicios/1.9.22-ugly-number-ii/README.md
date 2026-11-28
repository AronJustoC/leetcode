# 1.9.22. Ugly Number II

**Sección:** Maths  
**LeetCode:** [#264](https://leetcode.com/problems/ugly-number-ii/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

264. Ugly Number II

Dificultad: Medium

Un número feo (ugly number) es un entero positivo cuyos factores primos están
limitados a 2, 3 y 5.

Dado un entero `n`, devuelve el n-ésimo número feo.

Ejemplo 1:
  Input: n = 10
  Output: 12
  Explicación: [1, 2, 3, 4, 5, 6, 8, 9, 10, 12] es la secuencia de los 10
  primeros números feos.

Ejemplo 2:
  Input: n = 1
  Output: 1
  Explicación: 1 no tiene factores primos, por lo que todos sus factores
  primos están limitados a 2, 3 y 5.

Restricciones:
  1 <= n <= 1690

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Programación dinámica con tres punteros (factores 2, 3 y 5) y el mínimo de los candidatos.

## Complejidad

O(n) tiempo, O(n) espacio
