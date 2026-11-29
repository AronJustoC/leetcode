# 1.9.19. Power of Four

**Sección:** Maths  
**LeetCode:** [#342](https://leetcode.com/problems/power-of-four/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

342. Power of Four

Dificultad: Easy

Dado un entero `n`, devuelve `true` si es una potencia de cuatro. En caso contrario, devuelve `false`.

Un entero `n` es potencia de cuatro si existe un entero `x` tal que n == 4^x.

Ejemplo 1:
  Input: n = 16
  Output: true

Ejemplo 2:
  Input: n = 5
  Output: false

Ejemplo 3:
  Input: n = 1
  Output: true

Restricciones:
  -2^31 <= n <= 2^31 - 1

Follow-up: ¿Puedes resolverlo sin bucles ni recursión?

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Es potencia de dos (n & (n-1) == 0) y el bit está en posición par (n & 0x55555555).

## Complejidad

O(1) tiempo, O(1) espacio
