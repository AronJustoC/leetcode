# 1.7.4. Valid Parentheses

**Sección:** Strings  
**LeetCode:** [#20](https://leetcode.com/problems/valid-parentheses/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

20. Valid Parentheses
Dificultad: Fácil

Dada una cadena `s` que contiene solo los caracteres '(', ')', '{', '}', '[' y ']',
determina si la cadena de entrada es válida.

Una cadena es válida si:
  1. Los paréntesis abiertos se cierran con el mismo tipo de paréntesis.
  2. Los paréntesis abiertos se cierran en el orden correcto.
  3. Cada paréntesis de cierre tiene su correspondiente paréntesis de apertura
     del mismo tipo.

Ejemplo 1:
  Input: s = "()"
  Output: true

Ejemplo 2:
  Input: s = "()[]{}"
  Output: true

Ejemplo 3:
  Input: s = "(]"
  Output: false

Ejemplo 4:
  Input: s = "([])"
  Output: true

Ejemplo 5:
  Input: s = "([)]"
  Output: false

Restricciones:
  - 1 <= s.length <= 10^4
  - s consiste solo en paréntesis '()[]{}'.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Pila: los de apertura se apilan y cada cierre debe coincidir con el tope.

## Complejidad

O(n) tiempo, O(n) espacio
