# 1.8.2. Single Number

**Sección:** Bit Manipulation  
**LeetCode:** [#136](https://leetcode.com/problems/single-number/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

136. Single Number
Dificultad: Fácil

Dado un arreglo no vacío de enteros `nums`, cada elemento aparece dos veces
excepto uno. Encuentra ese elemento único.

Debes implementar una solución con complejidad de tiempo lineal y usar solo
espacio extra constante.

Ejemplo 1:
  Input: nums = [2,2,1]
  Output: 1

Ejemplo 2:
  Input: nums = [4,1,2,1,2]
  Output: 4

Ejemplo 3:
  Input: nums = [1]
  Output: 1

Restricciones:
  - 1 <= nums.length <= 3 * 10^4
  - -3 * 10^4 <= nums[i] <= 3 * 10^4
  - Cada elemento aparece dos veces excepto uno, que aparece una sola vez.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

XOR de todos los elementos: los pares se cancelan.

## Complejidad

O(n) tiempo, O(1) espacio
