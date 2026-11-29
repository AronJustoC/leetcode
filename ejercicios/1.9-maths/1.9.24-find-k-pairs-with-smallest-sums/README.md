# 1.9.24. Find K Pairs with Smallest Sums

**Sección:** Maths  
**LeetCode:** [#373](https://leetcode.com/problems/find-k-pairs-with-smallest-sums/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

373. Find K Pairs with Smallest Sums

Dificultad: Medium

Se te dan dos arreglos de enteros `nums1` y `nums2` ordenados de forma no
decreciente, y un entero `k`.

Define un par (u, v) que consiste en un elemento del primer arreglo y un
elemento del segundo arreglo.

Devuelve los `k` pares (u1, v1), (u2, v2), ..., (uk, vk) con las sumas más pequeñas.

Ejemplo 1:
  Input: nums1 = [1,7,11], nums2 = [2,4,6], k = 3
  Output: [[1,2],[1,4],[1,6]]
  Explicación: Se devuelven los primeros 3 pares de la secuencia:
  [1,2],[1,4],[1,6],[7,2],[7,4],[11,2],[7,6],[11,4],[11,6]

Ejemplo 2:
  Input: nums1 = [1,1,2], nums2 = [1,2,3], k = 2
  Output: [[1,1],[1,1]]
  Explicación: Se devuelven los primeros 2 pares de la secuencia:
  [1,1],[1,1],[1,2],[2,1],[1,2],[2,2],[1,3],[1,3],[2,3]

Restricciones:
  1 <= nums1.length, nums2.length <= 10^5
  -10^9 <= nums1[i], nums2[i] <= 10^9
  nums1 y nums2 están ordenados de forma no decreciente.
  1 <= k <= 10^4
  k <= nums1.length * nums2.length

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Min-heap con pares (i, 0); al sacar (i, j) se agrega (i, j+1).

## Complejidad

O(k log k) tiempo, O(k) espacio
