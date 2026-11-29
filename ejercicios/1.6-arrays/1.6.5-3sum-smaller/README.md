# 1.6.5. 3Sum Smaller

**Sección:** Arrays  
**LeetCode:** [#259](https://leetcode.com/problems/3sum-smaller/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

259. 3Sum Smaller
Dificultad: Medium

Dado un arreglo de `n` enteros `nums` y un entero `target`, encuentra el número
de tripletas de índices i, j, k con 0 <= i < j < k < n que satisfacen la
condición nums[i] + nums[j] + nums[k] < target.

Ejemplo 1:
  Input: nums = [-2,0,1,3], target = 2
  Output: 2
  Explicación: Porque hay dos tripletas cuya suma es menor que 2:
    [-2,0,1]
    [-2,0,3]

Ejemplo 2:
  Input: nums = [], target = 0
  Output: 0

Ejemplo 3:
  Input: nums = [0], target = 0
  Output: 0

Restricciones:
  - n == nums.length
  - 0 <= n <= 3500
  - -100 <= nums[i] <= 100
  - -100 <= target <= 100

Follow-up: ¿Puedes resolverlo en O(n^2) de tiempo?

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Ordenar; fijar i y usar dos punteros. Si la suma es menor que el objetivo, todos los pares hasta j cuentan.

## Complejidad

O(n²) tiempo, O(1) espacio
