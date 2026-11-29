# 1.8.1. Sum of Two Integers

**Sección:** Bit Manipulation  
**LeetCode:** [#371](https://leetcode.com/problems/sum-of-two-integers/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

371. Sum of Two Integers
Dificultad: Media

Dados dos enteros `a` y `b`, devuelve la suma de ambos sin usar los operadores
`+` y `-`.

Ejemplo 1:
  Input: a = 1, b = 2
  Output: 3

Ejemplo 2:
  Input: a = 2, b = 3
  Output: 5

Restricciones:
  - -1000 <= a, b <= 1000

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Sin usar + ni -: XOR da la suma sin acarreo y AND desplazado da el acarreo; repetir hasta que el acarreo sea 0.

## Complejidad

O(1) tiempo (32 bits), O(1) espacio
