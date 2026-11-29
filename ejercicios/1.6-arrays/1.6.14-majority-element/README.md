# 1.6.14. Majority Element

**Sección:** Arrays  
**LeetCode:** [#169](https://leetcode.com/problems/majority-element/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

169. Majority Element
Dificultad: Easy

Dado un arreglo `nums` de tamaño `n`, devuelve el elemento mayoritario.

El elemento mayoritario es el elemento que aparece más de ⌊n / 2⌋ veces. Puedes
asumir que el elemento mayoritario siempre existe en el arreglo.

Ejemplo 1:
  Input: nums = [3,2,3]
  Output: 3

Ejemplo 2:
  Input: nums = [2,2,1,1,1,2,2]
  Output: 2

Restricciones:
  - n == nums.length
  - 1 <= n <= 5 * 10^4
  - -10^9 <= nums[i] <= 10^9
  - La entrada se genera de forma que siempre existe un elemento mayoritario.

Follow-up: ¿Podrías resolver el problema en tiempo lineal y espacio O(1)?

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Algoritmo de Boyer-Moore: un candidato y un contador que sube o baja.

## Complejidad

O(n) tiempo, O(1) espacio
