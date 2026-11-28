# 1.9.2. Palindrome Number

**Sección:** Maths  
**LeetCode:** [#9](https://leetcode.com/problems/palindrome-number/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

9. Palindrome Number

Dificultad: Easy

Dado un entero `x`, devuelve `true` si `x` es un palíndromo y `false` en caso contrario.
Un entero es palíndromo cuando se lee igual de izquierda a derecha que de derecha a izquierda.

Ejemplo 1:
  Input: x = 121
  Output: true
  Explicación: 121 se lee 121 de izquierda a derecha y de derecha a izquierda.

Ejemplo 2:
  Input: x = -121
  Output: false
  Explicación: De izquierda a derecha se lee -121. De derecha a izquierda se lee 121-.
  Por lo tanto no es palíndromo.

Ejemplo 3:
  Input: x = 10
  Output: false
  Explicación: De derecha a izquierda se lee 01. No es palíndromo.

Restricciones:
  -2^31 <= x <= 2^31 - 1

Follow-up: ¿Puedes resolverlo sin convertir el entero a string?

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Invertir la mitad del número y comparar; los negativos son false.

## Complejidad

O(log n) tiempo, O(1) espacio
