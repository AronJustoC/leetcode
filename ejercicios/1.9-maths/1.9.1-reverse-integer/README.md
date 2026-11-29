# 1.9.1. Reverse Integer

**Sección:** Maths  
**LeetCode:** [#7](https://leetcode.com/problems/reverse-integer/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

7. Reverse Integer

Dificultad: Medium

Dado un entero con signo de 32 bits `x`, devuelve `x` con sus dígitos invertidos.
Si al invertir `x` el valor sale del rango de enteros con signo de 32 bits
[-2^31, 2^31 - 1], devuelve 0.

Supón que el entorno no permite almacenar enteros de 64 bits (con o sin signo).

Ejemplo 1:
  Input: x = 123
  Output: 321

Ejemplo 2:
  Input: x = -123
  Output: -321

Ejemplo 3:
  Input: x = 120
  Output: 21

Restricciones:
  -2^31 <= x <= 2^31 - 1

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Extraer dígitos con % y /10 y reconstruir; comprobar desbordamiento de 32 bits.

## Complejidad

O(log10 n) tiempo, O(1) espacio
