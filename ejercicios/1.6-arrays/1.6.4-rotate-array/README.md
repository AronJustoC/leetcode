# 1.6.4. Rotate Array

**Sección:** Arrays  
**LeetCode:** [#189](https://leetcode.com/problems/rotate-array/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

189. Rotate Array
Dificultad: Medium

Dado un arreglo de enteros `nums`, rota el arreglo hacia la derecha `k` pasos,
donde `k` es no negativo. Debes modificar el arreglo in-place.

Ejemplo 1:
  Input: nums = [1,2,3,4,5,6,7], k = 3
  Output: [5,6,7,1,2,3,4]
  Explicación:
    rotar 1 paso a la derecha: [7,1,2,3,4,5,6]
    rotar 2 pasos a la derecha: [6,7,1,2,3,4,5]
    rotar 3 pasos a la derecha: [5,6,7,1,2,3,4]

Ejemplo 2:
  Input: nums = [-1,-100,3,99], k = 2
  Output: [3,99,-1,-100]
  Explicación:
    rotar 1 paso a la derecha: [99,-1,-100,3]
    rotar 2 pasos a la derecha: [3,99,-1,-100]

Restricciones:
  - 1 <= nums.length <= 10^5
  - -2^31 <= nums[i] <= 2^31 - 1
  - 0 <= k <= 10^5

Follow-up:
  - Intenta encontrar tantas soluciones como puedas. Hay al menos tres formas
    diferentes de resolver este problema.
  - ¿Puedes hacerlo in-place con O(1) de espacio extra?

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Invertir todo el array, luego invertir las primeras k posiciones y las restantes.

## Complejidad

O(n) tiempo, O(1) espacio
