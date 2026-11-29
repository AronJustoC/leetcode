# 1.9.11. Count Primes

**Sección:** Maths  
**LeetCode:** [#204](https://leetcode.com/problems/count-primes/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

204. Count Primes

Dificultad: Medium

Dado un entero `n`, devuelve la cantidad de números primos estrictamente menores que `n`.

Ejemplo 1:
  Input: n = 10
  Output: 4
  Explicación: Hay 4 números primos menores que 10: 2, 3, 5, 7.

Ejemplo 2:
  Input: n = 0
  Output: 0

Ejemplo 3:
  Input: n = 1
  Output: 0

Restricciones:
  0 <= n <= 5 * 10^6

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Criba de Eratóstenes marcando desde i·i.

## Complejidad

O(n log log n) tiempo, O(n) espacio
