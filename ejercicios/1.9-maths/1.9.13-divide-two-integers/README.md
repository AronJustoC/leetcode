# 1.9.13. Divide Two Integers

**Sección:** Maths  
**LeetCode:** [#29](https://leetcode.com/problems/divide-two-integers/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

29. Divide Two Integers

Dificultad: Medium

Dados dos enteros `dividend` y `divisor`, divide los dos enteros SIN usar
multiplicación, división ni el operador módulo.

La división entera debe truncar hacia cero, es decir, perder su parte
fraccionaria. Por ejemplo, 8.345 se trunca a 8 y -2.7335 se trunca a -2.

Devuelve el cociente tras dividir `dividend` entre `divisor`.

Nota: Supón que trabajas en un entorno que solo puede almacenar enteros con
signo de 32 bits: [-2^31, 2^31 - 1]. Para este problema, si el cociente es
estrictamente mayor que 2^31 - 1, devuelve 2^31 - 1; y si es estrictamente
menor que -2^31, devuelve -2^31.

Ejemplo 1:
  Input: dividend = 10, divisor = 3
  Output: 3
  Explicación: 10/3 = 3.33333.. que se trunca a 3.

Ejemplo 2:
  Input: dividend = 7, divisor = -3
  Output: -2
  Explicación: 7/-3 = -2.33333.. que se trunca a -2.

Restricciones:
  -2^31 <= dividend, divisor <= 2^31 - 1
  divisor != 0

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Restas con desplazamientos (duplicar el divisor). Manejar el desbordamiento de -2^31 / -1.

## Complejidad

O(log² n) tiempo, O(1) espacio
