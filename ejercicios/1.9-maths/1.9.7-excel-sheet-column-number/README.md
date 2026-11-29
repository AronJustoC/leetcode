# 1.9.7. Excel Sheet Column Number

**Sección:** Maths  
**LeetCode:** [#171](https://leetcode.com/problems/excel-sheet-column-number/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

171. Excel Sheet Column Number

Dificultad: Easy

Dado un string `columnTitle` que representa el título de una columna tal como
aparece en una hoja de Excel, devuelve su número de columna correspondiente.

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
  Input: columnTitle = "A"
  Output: 1

Ejemplo 2:
  Input: columnTitle = "AB"
  Output: 28

Ejemplo 3:
  Input: columnTitle = "ZY"
  Output: 701

Restricciones:
  1 <= columnTitle.length <= 7
  columnTitle consiste solo de letras mayúsculas del alfabeto inglés.
  columnTitle está en el rango ["A", "FXSHRXW"].

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Base 26 con A=1 … Z=26: resultado = resultado·26 + valor.

## Complejidad

O(n) tiempo, O(1) espacio
