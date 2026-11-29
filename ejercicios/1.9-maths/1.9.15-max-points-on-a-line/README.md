# 1.9.15. Max Points on a Line

**Sección:** Maths  
**LeetCode:** [#149](https://leetcode.com/problems/max-points-on-a-line/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

149. Max Points on a Line

Dificultad: Hard

Dado un arreglo `points` donde `points[i] = [xi, yi]` representa un punto en
el plano X-Y, devuelve el número máximo de puntos que se encuentran sobre la
misma línea recta.

Ejemplo 1:
  Input: points = [[1,1],[2,2],[3,3]]
  Output: 3

Ejemplo 2:
  Input: points = [[1,1],[3,2],[5,3],[4,1],[2,3],[1,4]]
  Output: 4

Restricciones:
  1 <= points.length <= 300
  points[i].length == 2
  -10^4 <= xi, yi <= 10^4
  Todos los puntos son únicos.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Por cada punto, un mapa de pendientes normalizadas con gcd; el máximo es la respuesta.

## Complejidad

O(n²) tiempo, O(n) espacio
