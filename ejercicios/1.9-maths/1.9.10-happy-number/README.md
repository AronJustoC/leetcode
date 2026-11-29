# 1.9.10. Happy Number

**Sección:** Maths  
**LeetCode:** [#202](https://leetcode.com/problems/happy-number/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

202. Happy Number

Dificultad: Easy

Escribe un algoritmo que determine si un número `n` es feliz.

Un número feliz se define mediante el siguiente proceso:
  - Empezando con cualquier entero positivo, reemplaza el número por la suma
    de los cuadrados de sus dígitos.
  - Repite el proceso hasta que el número sea igual a 1 (donde se quedará), o
    entre en un ciclo infinito que no incluye el 1.
  - Los números para los que este proceso termina en 1 son felices.

Devuelve `true` si `n` es un número feliz y `false` si no lo es.

Ejemplo 1:
  Input: n = 19
  Output: true
  Explicación:
    1^2 + 9^2 = 82
    8^2 + 2^2 = 68
    6^2 + 8^2 = 100
    1^2 + 0^2 + 0^2 = 1

Ejemplo 2:
  Input: n = 2
  Output: false

Restricciones:
  1 <= n <= 2^31 - 1

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Detección de ciclo con Floyd sobre la secuencia de suma de cuadrados de dígitos.

## Complejidad

O(log n) tiempo, O(1) espacio
