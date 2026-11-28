# 1.7.2. Valid Palindrome

**Sección:** Strings  
**LeetCode:** [#125](https://leetcode.com/problems/valid-palindrome/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

125. Valid Palindrome
Dificultad: Fácil

Una frase es un palíndromo si, después de convertir todas las letras mayúsculas
en minúsculas y eliminar todos los caracteres no alfanuméricos, se lee igual de
izquierda a derecha que de derecha a izquierda. Los caracteres alfanuméricos
incluyen letras y números.

Dada una cadena `s`, devuelve `true` si es un palíndromo, o `false` en caso contrario.

Ejemplo 1:
  Input: s = "A man, a plan, a canal: Panama"
  Output: true
  Explicación: "amanaplanacanalpanama" es un palíndromo.

Ejemplo 2:
  Input: s = "race a car"
  Output: false
  Explicación: "raceacar" no es un palíndromo.

Ejemplo 3:
  Input: s = " "
  Output: true
  Explicación: Tras eliminar los caracteres no alfanuméricos, s es la cadena vacía "".
  Como la cadena vacía se lee igual en ambos sentidos, es un palíndromo.

Restricciones:
  - 1 <= s.length <= 2 * 10^5
  - s consiste solo en caracteres ASCII imprimibles.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Dos punteros saltando caracteres no alfanuméricos y comparando en minúsculas.

## Complejidad

O(n) tiempo, O(1) espacio
