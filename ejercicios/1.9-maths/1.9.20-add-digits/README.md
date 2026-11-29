# 1.9.20. Add Digits

**Sección:** Maths  
**LeetCode:** [#258](https://leetcode.com/problems/add-digits/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

258. Add Digits

Dificultad: Easy

Dado un entero `num`, suma repetidamente todos sus dígitos hasta que el
resultado tenga un solo dígito, y devuélvelo.

Ejemplo 1:
  Input: num = 38
  Output: 2
  Explicación: El proceso es
    38 --> 3 + 8 --> 11
    11 --> 1 + 1 --> 2
  Como 2 tiene un solo dígito, se devuelve.

Ejemplo 2:
  Input: num = 0
  Output: 0

Restricciones:
  0 <= num <= 2^31 - 1

Follow-up: ¿Puedes hacerlo sin bucles ni recursión en tiempo O(1)?

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Raíz digital: 1 + (num - 1) % 9 para num > 0.

## Complejidad

O(1) tiempo, O(1) espacio
