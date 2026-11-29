# 1.5.2. Kth Largest Element in an Array

**Sección:** Heaps  
**LeetCode:** [#215](https://leetcode.com/problems/kth-largest-element-in-an-array/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

215. Kth Largest Element in an Array
Dificultad: Media

Dado un arreglo de enteros `nums` y un entero `k`, devuelve el k-ésimo elemento más grande
del arreglo.

Ten en cuenta que es el k-ésimo elemento más grande en el orden ordenado, no el k-ésimo
elemento distinto.

¿Puedes resolverlo sin ordenar?

Ejemplo 1:
  Input: nums = [3,2,1,5,6,4], k = 2
  Output: 5

Ejemplo 2:
  Input: nums = [3,2,3,1,2,4,5,5,6], k = 4
  Output: 4

Restricciones:
  - 1 <= k <= nums.length <= 10^5
  - -10^4 <= nums[i] <= 10^4

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Min-heap de tamaño k: al superarlo se quita el menor; el tope es el k-ésimo mayor. Alternativa: quickselect.

## Complejidad

O(n log k) tiempo, O(k) espacio
