# 1.8.4. Single Number III

**Sección:** Bit Manipulation  
**LeetCode:** [#260](https://leetcode.com/problems/single-number-iii/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

260. Single Number III
Dificultad: Media

Dado un arreglo de enteros `nums` en el que exactamente dos elementos aparecen
una sola vez y todos los demás aparecen exactamente dos veces, encuentra los dos
elementos que aparecen una sola vez. Puedes devolver la respuesta en cualquier orden.

Debes escribir un algoritmo que se ejecute en tiempo lineal y use solo espacio
extra constante.

Ejemplo 1:
  Input: nums = [1,2,1,3,2,5]
  Output: [3,5]
  Explicación: [5, 3] también es una respuesta válida.

Ejemplo 2:
  Input: nums = [-1,0]
  Output: [-1,0]

Ejemplo 3:
  Input: nums = [0,1]
  Output: [1,0]

Restricciones:
  - 2 <= nums.length <= 3 * 10^4
  - -2^31 <= nums[i] <= 2^31 - 1
  - Cada entero de nums aparece dos veces excepto dos enteros que aparecen una vez.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

XOR total = a^b; separar por un bit distinto entre ambos y hacer XOR en cada grupo.

## Complejidad

O(n) tiempo, O(1) espacio
