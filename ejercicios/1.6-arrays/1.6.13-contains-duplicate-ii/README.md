# 1.6.13. Contains Duplicate II

**Sección:** Arrays  
**LeetCode:** [#219](https://leetcode.com/problems/contains-duplicate-ii/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

219. Contains Duplicate II
Dificultad: Easy

Dado un arreglo de enteros `nums` y un entero `k`, devuelve true si existen dos
índices distintos i y j en el arreglo tales que nums[i] == nums[j] y
abs(i - j) <= k.

Ejemplo 1:
  Input: nums = [1,2,3,1], k = 3
  Output: true

Ejemplo 2:
  Input: nums = [1,0,1,1], k = 1
  Output: true

Ejemplo 3:
  Input: nums = [1,2,3,1,2,3], k = 2
  Output: false

Restricciones:
  - 1 <= nums.length <= 10^5
  - -10^9 <= nums[i] <= 10^9
  - 0 <= k <= 10^5

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Set de ventana deslizante de tamaño k: si el valor ya está, true; se quita el que sale de la ventana.

## Complejidad

O(n) tiempo, O(min(n,k)) espacio
