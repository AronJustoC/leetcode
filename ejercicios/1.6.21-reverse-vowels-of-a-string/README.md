# 1.6.21. Reverse Vowels of a String

**Sección:** Arrays  
**LeetCode:** [#345](https://leetcode.com/problems/reverse-vowels-of-a-string/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

345. Reverse Vowels of a String
Dificultad: Easy

Dada una cadena `s`, invierte solo todas las vocales de la cadena y devuélvela.

Las vocales son 'a', 'e', 'i', 'o' y 'u', y pueden aparecer tanto en minúsculas
como en mayúsculas, más de una vez.

Ejemplo 1:
  Input: s = "IceCreAm"
  Output: "AceCreIm"
  Explicación: Las vocales en s son ['I', 'e', 'e', 'A']. Al invertirlas, s se
    convierte en "AceCreIm".

Ejemplo 2:
  Input: s = "leetcode"
  Output: "leotcede"

Restricciones:
  - 1 <= s.length <= 3 * 10^5
  - s consiste en caracteres ASCII imprimibles.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Dos punteros: saltar consonantes e intercambiar vocales.

## Complejidad

O(n) tiempo, O(n) espacio
