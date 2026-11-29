# 1.9.21. Ugly Number

**Sección:** Maths  
**LeetCode:** [#263](https://leetcode.com/problems/ugly-number/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

263. Ugly Number

Dificultad: Easy

Un número feo (ugly number) es un entero positivo cuyos factores primos están
limitados a 2, 3 y 5.

Dado un entero `n`, devuelve `true` si `n` es un número feo.

Ejemplo 1:
  Input: n = 6
  Output: true
  Explicación: 6 = 2 × 3

Ejemplo 2:
  Input: n = 1
  Output: true
  Explicación: 1 no tiene factores primos.

Ejemplo 3:
  Input: n = 14
  Output: false
  Explicación: 14 no es feo porque incluye el factor primo 7.

Restricciones:
  -2^31 <= n <= 2^31 - 1

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Dividir entre 2, 3 y 5 mientras sea posible; es ugly si queda 1.

## Complejidad

O(log n) tiempo, O(1) espacio
