# 1.9.6. Fraction to Recurring Decimal

**Sección:** Maths  
**LeetCode:** [#166](https://leetcode.com/problems/fraction-to-recurring-decimal/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

166. Fraction to Recurring Decimal

Dificultad: Medium

Dados dos enteros que representan el `numerator` y el `denominator` de una
fracción, devuelve la fracción en formato string.

Si la parte fraccionaria es periódica, encierra la parte que se repite entre paréntesis.
Si hay varias respuestas posibles, devuelve cualquiera.
Se garantiza que la longitud del resultado es menor que 10^4 para todas las entradas.

Ejemplo 1:
  Input: numerator = 1, denominator = 2
  Output: "0.5"

Ejemplo 2:
  Input: numerator = 2, denominator = 1
  Output: "2"

Ejemplo 3:
  Input: numerator = 4, denominator = 333
  Output: "0.(012)"

Restricciones:
  -2^31 <= numerator, denominator <= 2^31 - 1
  denominator != 0

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

División larga guardando el resto en un mapa; cuando un resto se repite, el ciclo empieza ahí. Cuidar signos y enteros grandes.

## Complejidad

O(d) tiempo, O(d) espacio
