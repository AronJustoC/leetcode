# 1.6.23. Container With Most Water

**Sección:** Arrays  
**LeetCode:** [#11](https://leetcode.com/problems/container-with-most-water/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

11. Container With Most Water
Dificultad: Medium

Se te da un arreglo de enteros `height` de longitud `n`. Hay `n` líneas
verticales dibujadas de tal forma que los dos extremos de la i-ésima línea son
(i, 0) y (i, height[i]).

Encuentra dos líneas que, junto con el eje x, formen un contenedor tal que el
contenedor contenga la mayor cantidad de agua.

Devuelve la cantidad máxima de agua que puede almacenar un contenedor.

Nota: no puedes inclinar el contenedor.

Ejemplo 1:
  Input: height = [1,8,6,2,5,4,8,3,7]
  Output: 49
  Explicación: Las líneas verticales están representadas por el arreglo
    [1,8,6,2,5,4,8,3,7]. En este caso, el área máxima de agua que el contenedor
    puede contener es 49.

Ejemplo 2:
  Input: height = [1,1]
  Output: 1

Restricciones:
  - n == height.length
  - 2 <= n <= 10^5
  - 0 <= height[i] <= 10^4

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Dos punteros desde los extremos; mover siempre el de menor altura.

## Complejidad

O(n) tiempo, O(1) espacio
