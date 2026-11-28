# 1.6.6. 3Sum Closest

**Sección:** Arrays  
**LeetCode:** [#16](https://leetcode.com/problems/3sum-closest/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

16. 3Sum Closest
Dificultad: Medium

Dado un arreglo de enteros `nums` de longitud `n` y un entero `target`, encuentra
tres enteros en `nums` tales que su suma sea la más cercana a `target`.

Devuelve la suma de los tres enteros.

Puedes asumir que cada entrada tiene exactamente una solución.

Ejemplo 1:
  Input: nums = [-1,2,1,-4], target = 1
  Output: 2
  Explicación: La suma más cercana al target es 2 (-1 + 2 + 1 = 2).

Ejemplo 2:
  Input: nums = [0,0,0], target = 1
  Output: 0
  Explicación: La suma más cercana al target es 0 (0 + 0 + 0 = 0).

Restricciones:
  - 3 <= nums.length <= 500
  - -1000 <= nums[i] <= 1000
  - -10^4 <= target <= 10^4

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Ordenar, fijar i y dos punteros; actualizar la mejor suma según la distancia al objetivo.

## Complejidad

O(n²) tiempo, O(1) espacio
