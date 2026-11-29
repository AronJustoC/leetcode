# 1.8.3. Single Number II

**Sección:** Bit Manipulation  
**LeetCode:** [#137](https://leetcode.com/problems/single-number-ii/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

137. Single Number II
Dificultad: Media

Dado un arreglo de enteros `nums` donde cada elemento aparece exactamente tres
veces excepto uno, que aparece exactamente una vez, encuentra ese elemento único
y devuélvelo.

Debes implementar una solución con complejidad de tiempo lineal y usar solo
espacio extra constante.

Ejemplo 1:
  Input: nums = [2,2,3,2]
  Output: 3

Ejemplo 2:
  Input: nums = [0,1,0,1,0,1,99]
  Output: 99

Restricciones:
  - 1 <= nums.length <= 3 * 10^4
  - -2^31 <= nums[i] <= 2^31 - 1
  - Cada elemento de nums aparece exactamente tres veces excepto uno, que aparece una vez.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Contar bits en cada posición módulo 3, o una máquina de estados ones/twos.

## Complejidad

O(n) tiempo, O(1) espacio
