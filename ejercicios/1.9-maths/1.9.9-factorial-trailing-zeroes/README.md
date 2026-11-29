# 1.9.9. Factorial Trailing Zeroes

**Sección:** Maths  
**LeetCode:** [#172](https://leetcode.com/problems/factorial-trailing-zeroes/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

172. Factorial Trailing Zeroes

Dificultad: Medium

Dado un entero `n`, devuelve el número de ceros finales (trailing zeroes) en `n!`.

Nota: n! = n * (n - 1) * (n - 2) * ... * 3 * 2 * 1.

Ejemplo 1:
  Input: n = 3
  Output: 0
  Explicación: 3! = 6, no tiene ceros finales.

Ejemplo 2:
  Input: n = 5
  Output: 1
  Explicación: 5! = 120, tiene un cero final.

Ejemplo 3:
  Input: n = 0
  Output: 0

Restricciones:
  0 <= n <= 10^4

Follow-up: ¿Puedes escribir una solución que funcione en complejidad de tiempo logarítmica?

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Contar los factores 5 de n!: suma de floor(n/5^k).

## Complejidad

O(log n) tiempo, O(1) espacio
