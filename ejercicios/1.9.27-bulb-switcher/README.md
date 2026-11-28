# 1.9.27. Bulb Switcher

**Sección:** Maths  
**LeetCode:** [#319](https://leetcode.com/problems/bulb-switcher/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

319. Bulb Switcher

Dificultad: Medium

Hay `n` bombillas que inicialmente están apagadas. Primero enciendes todas
las bombillas; luego apagas una de cada dos.

En la tercera ronda, cambias el estado de una de cada tres bombillas
(la enciendes si está apagada o la apagas si está encendida). En la i-ésima
ronda, cambias el estado de una de cada `i` bombillas. En la ronda `n`, solo
cambias el estado de la última bombilla.

Devuelve el número de bombillas que quedan encendidas después de `n` rondas.

Ejemplo 1:
  Input: n = 3
  Output: 1
  Explicación: Al principio, las tres bombillas están [apagada, apagada, apagada].
  Tras la primera ronda: [encendida, encendida, encendida].
  Tras la segunda ronda: [encendida, apagada, encendida].
  Tras la tercera ronda: [encendida, apagada, apagada].
  Por lo tanto, devuelve 1 porque solo una bombilla está encendida.

Ejemplo 2:
  Input: n = 0
  Output: 0

Ejemplo 3:
  Input: n = 1
  Output: 1

Restricciones:
  0 <= n <= 10^9

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Una bombilla queda encendida si tiene número impar de divisores, es decir, si su posición es cuadrado perfecto: floor(sqrt(n)).

## Complejidad

O(1) tiempo, O(1) espacio
