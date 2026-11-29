# 1.9.25. Self Crossing

**Sección:** Maths  
**LeetCode:** [#335](https://leetcode.com/problems/self-crossing/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

335. Self Crossing

Dificultad: Hard

Se te da un arreglo de enteros `distance`.

Empiezas en el punto (0, 0) de un plano X-Y y te mueves `distance[0]` metros
hacia el norte, luego `distance[1]` metros hacia el oeste, `distance[2]`
metros hacia el sur, `distance[3]` metros hacia el este, y así sucesivamente.
Es decir, después de cada movimiento tu dirección cambia en sentido antihorario.

Devuelve `true` si tu trayectoria se cruza consigo misma o `false` si no lo hace.

Ejemplo 1:
  Input: distance = [2,1,1,2]
  Output: true
  Explicación: La trayectoria se cruza consigo misma en el punto (0, 1).

Ejemplo 2:
  Input: distance = [1,2,3,4]
  Output: false
  Explicación: La trayectoria no se cruza consigo misma en ningún punto.

Ejemplo 3:
  Input: distance = [1,1,1,2,1]
  Output: true
  Explicación: La trayectoria se cruza consigo misma en el punto (0, 0).

Restricciones:
  1 <= distance.length <= 10^5
  1 <= distance[i] <= 10^5

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Casos de cruce según la forma de la espiral de distancias.

## Complejidad

O(n) tiempo, O(1) espacio
