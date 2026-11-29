# 1.7.3. Word Pattern

**Sección:** Strings  
**LeetCode:** [#290](https://leetcode.com/problems/word-pattern/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

290. Word Pattern
Dificultad: Fácil

Dado un patrón `pattern` y una cadena `s`, determina si `s` sigue el mismo patrón.

Aquí "seguir" significa una correspondencia completa, tal que existe una biyección
entre cada letra de `pattern` y cada palabra no vacía de `s`. Específicamente:
  - Cada letra de `pattern` se asocia exactamente con una única palabra de `s`.
  - Cada palabra única de `s` se asocia exactamente con una letra de `pattern`.
  - Ninguna letra se asocia a dos palabras y ninguna palabra a dos letras.

Ejemplo 1:
  Input: pattern = "abba", s = "dog cat cat dog"
  Output: true
  Explicación: La biyección es 'a' -> "dog", 'b' -> "cat".

Ejemplo 2:
  Input: pattern = "abba", s = "dog cat cat fish"
  Output: false

Ejemplo 3:
  Input: pattern = "aaaa", s = "dog cat cat dog"
  Output: false

Restricciones:
  - 1 <= pattern.length <= 300
  - pattern contiene solo letras minúsculas del alfabeto inglés.
  - 1 <= s.length <= 3000
  - s contiene solo letras minúsculas y espacios ' '.
  - s no contiene espacios al inicio ni al final.
  - Todas las palabras de s están separadas por un solo espacio.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Dos mapas bidireccionales: patrón→palabra y palabra→patrón deben ser consistentes.

## Complejidad

O(n) tiempo, O(n) espacio
