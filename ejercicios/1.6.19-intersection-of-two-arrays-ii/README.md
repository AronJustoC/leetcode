# 1.6.19. Intersection of Two Arrays II

**Sección:** Arrays  
**LeetCode:** [#350](https://leetcode.com/problems/intersection-of-two-arrays-ii/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

350. Intersection of Two Arrays II
Dificultad: Easy

Dados dos arreglos de enteros `nums1` y `nums2`, devuelve un arreglo con su
intersección. Cada elemento del resultado debe aparecer tantas veces como
aparezca en ambos arreglos, y puedes devolver el resultado en cualquier orden.

Ejemplo 1:
  Input: nums1 = [1,2,2,1], nums2 = [2,2]
  Output: [2,2]

Ejemplo 2:
  Input: nums1 = [4,9,5], nums2 = [9,4,9,8,4]
  Output: [4,9]
  Explicación: [9,4] también es aceptado.

Restricciones:
  - 1 <= nums1.length, nums2.length <= 1000
  - 0 <= nums1[i], nums2[i] <= 1000

Follow-up:
  - ¿Qué pasa si el arreglo dado ya está ordenado? ¿Cómo optimizarías tu algoritmo?
  - ¿Qué pasa si el tamaño de nums1 es pequeño comparado con el de nums2? ¿Qué
    algoritmo es mejor?
  - ¿Qué pasa si los elementos de nums2 están almacenados en disco y la memoria es
    limitada de modo que no puedes cargar todos los elementos a la vez?

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Mapa de conteos del primer array y consumir en el segundo. Con arrays ordenados sirven dos punteros.

## Complejidad

O(n+m) tiempo, O(min(n,m)) espacio
