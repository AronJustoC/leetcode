# 1.9.8. Excel Sheet Column Title

**Sección:** Maths  
**LeetCode:** [#168](https://leetcode.com/problems/excel-sheet-column-title/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

168. Excel Sheet Column Title

Dificultad: Easy

Dado un entero `columnNumber`, devuelve el título de columna correspondiente
tal como aparece en una hoja de Excel.

Por ejemplo:
  A -> 1
  B -> 2
  C -> 3
  ...
  Z -> 26
  AA -> 27
  AB -> 28
  ...

Ejemplo 1:
  Input: columnNumber = 1
  Output: "A"

Ejemplo 2:
  Input: columnNumber = 28
  Output: "AB"

Ejemplo 3:
  Input: columnNumber = 701
  Output: "ZY"

Restricciones:
  1 <= columnNumber <= 2^31 - 1

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Base 26 sin cero: restar 1 antes de cada división.

## Complejidad

O(log n) tiempo, O(log n) espacio
