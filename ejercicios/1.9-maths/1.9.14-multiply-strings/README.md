# 1.9.14. Multiply Strings

**Sección:** Maths  
**LeetCode:** [#43](https://leetcode.com/problems/multiply-strings/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

43. Multiply Strings

Dificultad: Medium

Dados dos enteros no negativos `num1` y `num2` representados como strings,
devuelve el producto de `num1` y `num2`, también representado como string.

Nota: No debes usar ninguna librería de BigInteger ni convertir las entradas
directamente a entero.

Ejemplo 1:
  Input: num1 = "2", num2 = "3"
  Output: "6"

Ejemplo 2:
  Input: num1 = "123", num2 = "456"
  Output: "56088"

Restricciones:
  1 <= num1.length, num2.length <= 200
  num1 y num2 consisten solo de dígitos.
  Ni num1 ni num2 contienen ceros a la izquierda, excepto el propio número 0.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Multiplicar dígito a dígito en un arreglo de tamaño m+n y acarrear.

## Complejidad

O(m·n) tiempo, O(m+n) espacio
