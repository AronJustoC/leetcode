# 1.6.25. Trapping Rain Water

**Sección:** Arrays  
**LeetCode:** [#42](https://leetcode.com/problems/trapping-rain-water/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

42. Trapping Rain Water
Dificultad: Hard

Dados `n` enteros no negativos que representan un mapa de elevación donde el
ancho de cada barra es 1, calcula cuánta agua puede atrapar después de llover.

Ejemplo 1:
  Input: height = [0,1,0,2,1,0,1,3,2,1,2,1]
  Output: 6
  Explicación: El mapa de elevación anterior está representado por el arreglo
    [0,1,0,2,1,0,1,3,2,1,2,1]. En este caso se atrapan 6 unidades de agua de
    lluvia.

Ejemplo 2:
  Input: height = [4,2,0,3,2,5]
  Output: 9

Restricciones:
  - n == height.length
  - 1 <= n <= 2 * 10^4
  - 0 <= height[i] <= 10^5

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Dos punteros con maxLeft y maxRight; llenar por el lado de menor máximo.

## Complejidad

O(n) tiempo, O(1) espacio
