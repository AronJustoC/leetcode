# 1.6.28. Find Minimum in Rotated Sorted Array

**Sección:** Arrays  
**LeetCode:** [#153](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

153. Find Minimum in Rotated Sorted Array
Dificultad: Medium

Supón que un arreglo de longitud `n` ordenado en orden ascendente es rotado entre
1 y `n` veces. Por ejemplo, el arreglo nums = [0,1,2,4,5,6,7] podría convertirse en:
  - [4,5,6,7,0,1,2] si fue rotado 4 veces.
  - [0,1,2,4,5,6,7] si fue rotado 7 veces.

Nota que rotar un arreglo [a[0], a[1], a[2], ..., a[n-1]] una vez da como
resultado el arreglo [a[n-1], a[0], a[1], a[2], ..., a[n-2]].

Dado el arreglo ordenado y rotado `nums` de elementos únicos, devuelve el
elemento mínimo de este arreglo.

Debes escribir un algoritmo que se ejecute en tiempo O(log n).

Ejemplo 1:
  Input: nums = [3,4,5,1,2]
  Output: 1
  Explicación: El arreglo original era [1,2,3,4,5] rotado 3 veces.

Ejemplo 2:
  Input: nums = [4,5,6,7,0,1,2]
  Output: 0
  Explicación: El arreglo original era [0,1,2,4,5,6,7] y fue rotado 4 veces.

Ejemplo 3:
  Input: nums = [11,13,15,17]
  Output: 11
  Explicación: El arreglo original era [11,13,15,17] y fue rotado 4 veces.

Restricciones:
  - n == nums.length
  - 1 <= n <= 5000
  - -5000 <= nums[i] <= 5000
  - Todos los enteros de nums son únicos.
  - nums está ordenado y rotado entre 1 y n veces.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Búsqueda binaria comparando mid con right; el mínimo está en la mitad no ordenada.

## Complejidad

O(log n) tiempo, O(1) espacio
