# 1.9.4. Subsets

**Sección:** Maths  
**LeetCode:** [#78](https://leetcode.com/problems/subsets/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

78. Subsets

Dificultad: Medium

Dado un arreglo de enteros `nums` con elementos únicos, devuelve todos los
subconjuntos posibles (el conjunto potencia).

El resultado no debe contener subconjuntos duplicados. Puedes devolverlos en cualquier orden.

Ejemplo 1:
  Input: nums = [1,2,3]
  Output: [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]

Ejemplo 2:
  Input: nums = [0]
  Output: [[],[0]]

Restricciones:
  1 <= nums.length <= 10
  -10 <= nums[i] <= 10
  Todos los números de nums son únicos.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Backtracking: decidir incluir o no cada elemento.

## Complejidad

O(n·2^n) tiempo, O(n) pila
