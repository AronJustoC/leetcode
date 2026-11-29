# 1.9.3. Pow(x,n)

**Sección:** Maths  
**LeetCode:** [#50](https://leetcode.com/problems/powx-n/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

50. Pow(x, n)

Dificultad: Medium

Implementa pow(x, n), que calcula `x` elevado a la potencia `n` (es decir, x^n).

Ejemplo 1:
  Input: x = 2.00000, n = 10
  Output: 1024.00000

Ejemplo 2:
  Input: x = 2.10000, n = 3
  Output: 9.26100

Ejemplo 3:
  Input: x = 2.00000, n = -2
  Output: 0.25000
  Explicación: 2^-2 = 1/2^2 = 1/4 = 0.25

Restricciones:
  -100.0 < x < 100.0
  -2^31 <= n <= 2^31 - 1
  n es un entero.
  O bien x no es cero, o bien n > 0.
  -10^4 <= x^n <= 10^4

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Exponenciación rápida: elevar al cuadrado y dividir el exponente entre 2; si n es negativo, invertir x.

## Complejidad

O(log n) tiempo, O(1) espacio
