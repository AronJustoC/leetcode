# 1.6.22. Intersection of Two Arrays

**Sección:** Arrays  
**LeetCode:** [#349](https://leetcode.com/problems/intersection-of-two-arrays/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

349. Intersection of Two Arrays
Dificultad: Easy

Dados dos arreglos de enteros `nums1` y `nums2`, devuelve un arreglo con su
intersección. Cada elemento del resultado debe ser único y puedes devolver el
resultado en cualquier orden.

Ejemplo 1:
  Input: nums1 = [1,2,2,1], nums2 = [2,2]
  Output: [2]

Ejemplo 2:
  Input: nums1 = [4,9,5], nums2 = [9,4,9,8,4]
  Output: [9,4]
  Explicación: [4,9] también es aceptado.

Restricciones:
  - 1 <= nums1.length, nums2.length <= 1000
  - 0 <= nums1[i], nums2[i] <= 1000

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Set del primero; filtrar del segundo los valores presentes, sin repetir.

## Complejidad

O(n+m) tiempo, O(n) espacio
