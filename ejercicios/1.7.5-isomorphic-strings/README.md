# 1.7.5. Isomorphic Strings

**Sección:** Strings  
**LeetCode:** [#205](https://leetcode.com/problems/isomorphic-strings/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

205. Isomorphic Strings
Dificultad: Fácil

Dadas dos cadenas `s` y `t`, determina si son isomorfas.

Dos cadenas `s` y `t` son isomorfas si los caracteres de `s` pueden reemplazarse
para obtener `t`.

Todas las apariciones de un carácter deben reemplazarse por otro carácter
preservando el orden. Dos caracteres distintos no pueden mapearse al mismo
carácter, pero un carácter puede mapearse a sí mismo.

Ejemplo 1:
  Input: s = "egg", t = "add"
  Output: true
  Explicación: 'e' -> 'a' y 'g' -> 'd'.

Ejemplo 2:
  Input: s = "foo", t = "bar"
  Output: false
  Explicación: 'o' tendría que mapearse a 'a' y a 'r' a la vez.

Ejemplo 3:
  Input: s = "paper", t = "title"
  Output: true

Restricciones:
  - 1 <= s.length <= 5 * 10^4
  - t.length == s.length
  - s y t consisten en cualquier carácter ASCII válido.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Mapas bidireccionales de caracteres entre s y t.

## Complejidad

O(n) tiempo, O(1) espacio con alfabeto fijo
