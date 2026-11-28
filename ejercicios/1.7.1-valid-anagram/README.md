# 1.7.1. Valid Anagram

**Sección:** Strings  
**LeetCode:** [#242](https://leetcode.com/problems/valid-anagram/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

242. Valid Anagram
Dificultad: Fácil

Dadas dos cadenas `s` y `t`, devuelve `true` si `t` es un anagrama de `s`, y
`false` en caso contrario.

Un anagrama es una palabra o frase formada reordenando las letras de otra,
usando todas las letras originales exactamente una vez.

Ejemplo 1:
  Input: s = "anagram", t = "nagaram"
  Output: true

Ejemplo 2:
  Input: s = "rat", t = "car"
  Output: false

Restricciones:
  - 1 <= s.length, t.length <= 5 * 10^4
  - s y t contienen solo letras minúsculas del alfabeto inglés.

Follow-up: ¿Qué pasaría si las entradas contienen caracteres Unicode? ¿Cómo
adaptarías tu solución a ese caso?

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Contar letras con un array de 26 posiciones; ambos conteos deben coincidir.

## Complejidad

O(n) tiempo, O(1) espacio
