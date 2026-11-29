# 1.6.12. Move Zeroes

**Sección:** Arrays  
**LeetCode:** [#283](https://leetcode.com/problems/move-zeroes/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

283. Move Zeroes
Dificultad: Easy

Dado un arreglo de enteros `nums`, mueve todos los 0 al final manteniendo el
orden relativo de los elementos distintos de cero.

Nota que debes hacerlo in-place sin hacer una copia del arreglo.

Ejemplo 1:
  Input: nums = [0,1,0,3,12]
  Output: [1,3,12,0,0]

Ejemplo 2:
  Input: nums = [0]
  Output: [0]

Restricciones:
  - 1 <= nums.length <= 10^4
  - -2^31 <= nums[i] <= 2^31 - 1

Follow-up: ¿Puedes minimizar el número total de operaciones realizadas?

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Puntero de escritura: copiar los no-ceros al frente y rellenar ceros al final.

## Complejidad

O(n) tiempo, O(1) espacio
