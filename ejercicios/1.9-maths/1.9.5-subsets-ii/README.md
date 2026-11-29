# 1.9.5. Subsets II

**Sección:** Maths  
**LeetCode:** [#90](https://leetcode.com/problems/subsets-ii/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

90. Subsets II

Dificultad: Medium

Dado un arreglo de enteros `nums` que puede contener duplicados, devuelve todos
los subconjuntos posibles (el conjunto potencia).

El resultado no debe contener subconjuntos duplicados. Puedes devolverlos en cualquier orden.

Ejemplo 1:
  Input: nums = [1,2,2]
  Output: [[],[1],[1,2],[1,2,2],[2],[2,2]]

Ejemplo 2:
  Input: nums = [0]
  Output: [[],[0]]

Restricciones:
  1 <= nums.length <= 10
  -10 <= nums[i] <= 10

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Ordenar y backtracking saltando duplicados en el mismo nivel.

## Complejidad

O(n·2^n) tiempo, O(n) pila
