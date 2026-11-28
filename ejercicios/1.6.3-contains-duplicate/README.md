# 1.6.3. Contains Duplicate

**Sección:** Arrays  
**LeetCode:** [#217](https://leetcode.com/problems/contains-duplicate/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

217. Contains Duplicate
Dificultad: Easy

Dado un arreglo de enteros `nums`, devuelve true si algún valor aparece al menos
dos veces en el arreglo, y devuelve false si cada elemento es distinto.

Ejemplo 1:
  Input: nums = [1,2,3,1]
  Output: true
  Explicación: El elemento 1 aparece en los índices 0 y 3.

Ejemplo 2:
  Input: nums = [1,2,3,4]
  Output: false
  Explicación: Todos los elementos son distintos.

Ejemplo 3:
  Input: nums = [1,1,1,3,3,4,3,2,4,2]
  Output: true

Restricciones:
  - 1 <= nums.length <= 10^5
  - -10^9 <= nums[i] <= 10^9

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Usar un Set: si un valor ya está, hay duplicado.

## Complejidad

O(n) tiempo, O(n) espacio
