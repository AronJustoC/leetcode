# 1.9.28. Nim Game

**Sección:** Maths  
**LeetCode:** [#292](https://leetcode.com/problems/nim-game/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

292. Nim Game

Dificultad: Easy

Estás jugando el siguiente juego Nim con tu amigo:
  - Inicialmente hay un montón de piedras sobre la mesa.
  - Tú y tu amigo alternan turnos, y tú empiezas.
  - En cada turno, la persona a quien le toca retira de 1 a 3 piedras del montón.
  - Quien retire la última piedra gana.

Dado `n`, el número de piedras del montón, devuelve `true` si puedes ganar el
juego suponiendo que tanto tú como tu amigo juegan de forma óptima; en caso
contrario, devuelve `false`.

Ejemplo 1:
  Input: n = 4
  Output: false
  Explicación: Estos son los resultados posibles:
    1. Retiras 1 piedra. Tu amigo retira 3, incluida la última. Tu amigo gana.
    2. Retiras 2 piedras. Tu amigo retira 2, incluida la última. Tu amigo gana.
    3. Retiras 3 piedras. Tu amigo retira la última. Tu amigo gana.
  En todos los casos, tu amigo gana.

Ejemplo 2:
  Input: n = 1
  Output: true

Ejemplo 3:
  Input: n = 2
  Output: true

Restricciones:
  1 <= n <= 2^31 - 1

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Si n % 4 != 0 gana el primero; si es múltiplo de 4 pierde.

## Complejidad

O(1) tiempo, O(1) espacio
