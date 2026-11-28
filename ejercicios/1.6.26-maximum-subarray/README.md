# 1.6.26. Maximum Subarray

**Sección:** Arrays  
**LeetCode:** [#53](https://leetcode.com/problems/maximum-subarray/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

53. Maximum Subarray
Dificultad: Medium

Dado un arreglo de enteros `nums`, encuentra el subarreglo con la suma más
grande y devuelve su suma.

Ejemplo 1:
  Input: nums = [-2,1,-3,4,-1,2,1,-5,4]
  Output: 6
  Explicación: El subarreglo [4,-1,2,1] tiene la suma más grande, 6.

Ejemplo 2:
  Input: nums = [1]
  Output: 1
  Explicación: El subarreglo [1] tiene la suma más grande, 1.

Ejemplo 3:
  Input: nums = [5,4,-1,7,8]
  Output: 23
  Explicación: El subarreglo [5,4,-1,7,8] tiene la suma más grande, 23.

Restricciones:
  - 1 <= nums.length <= 10^5
  - -10^4 <= nums[i] <= 10^4

Follow-up: Si ya encontraste la solución O(n), intenta programar otra solución
usando el enfoque de divide y vencerás, que es más sutil.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Kadane: mantener la mejor suma terminando en i; reiniciar cuando se vuelve negativa.

## Complejidad

O(n) tiempo, O(1) espacio
