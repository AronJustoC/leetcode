# 1.7.6. Reverse String

**Sección:** Strings  
**LeetCode:** [#344](https://leetcode.com/problems/reverse-string/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

344. Reverse String
Dificultad: Fácil

Escribe una función que invierta una cadena. La cadena de entrada se da como un
arreglo de caracteres `s`.

Debes hacerlo modificando el arreglo de entrada in-place con O(1) de memoria extra.

Ejemplo 1:
  Input: s = ["h","e","l","l","o"]
  Output: ["o","l","l","e","h"]

Ejemplo 2:
  Input: s = ["H","a","n","n","a","h"]
  Output: ["h","a","n","n","a","H"]

Restricciones:
  - 1 <= s.length <= 10^5
  - s[i] es un carácter ASCII imprimible.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Dos punteros intercambiando de extremo a extremo.

## Complejidad

O(n) tiempo, O(1) espacio
