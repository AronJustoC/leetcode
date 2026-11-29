# 1.9.17. Power of Three

**Sección:** Maths  
**LeetCode:** [#326](https://leetcode.com/problems/power-of-three/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

326. Power of Three

Dificultad: Easy

Dado un entero `n`, devuelve `true` si es una potencia de tres. En caso contrario, devuelve `false`.

Un entero `n` es potencia de tres si existe un entero `x` tal que n == 3^x.

Ejemplo 1:
  Input: n = 27
  Output: true
  Explicación: 27 = 3^3

Ejemplo 2:
  Input: n = 0
  Output: false
  Explicación: No existe x tal que 3^x = 0.

Ejemplo 3:
  Input: n = -1
  Output: false
  Explicación: No existe x tal que 3^x = (-1).

Restricciones:
  -2^31 <= n <= 2^31 - 1

Follow-up: ¿Puedes resolverlo sin bucles ni recursión?

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Dividir entre 3 mientras sea divisible. Con logaritmos hay que cuidar la precisión.

## Complejidad

O(log n) tiempo, O(1) espacio
