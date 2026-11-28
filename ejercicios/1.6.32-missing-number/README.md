# 1.6.32. Missing Number

**Sección:** Arrays  
**LeetCode:** [#268](https://leetcode.com/problems/missing-number/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

268. Missing Number
Dificultad: Easy

Dado un arreglo `nums` que contiene `n` números distintos en el rango [0, n],
devuelve el único número del rango que falta en el arreglo.

Ejemplo 1:
  Input: nums = [3,0,1]
  Output: 2
  Explicación: n = 3 ya que hay 3 números, así que todos los números están en el
    rango [0,3]. 2 es el número que falta en el rango ya que no aparece en nums.

Ejemplo 2:
  Input: nums = [0,1]
  Output: 2
  Explicación: n = 2 ya que hay 2 números, así que todos los números están en el
    rango [0,2]. 2 es el número que falta en el rango ya que no aparece en nums.

Ejemplo 3:
  Input: nums = [9,6,4,2,3,5,7,0,1]
  Output: 8
  Explicación: n = 9 ya que hay 9 números, así que todos los números están en el
    rango [0,9]. 8 es el número que falta en el rango ya que no aparece en nums.

Restricciones:
  - n == nums.length
  - 1 <= n <= 10^4
  - 0 <= nums[i] <= n
  - Todos los números de nums son únicos.

Follow-up: ¿Podrías implementar una solución usando solo O(1) de espacio extra y
O(n) de tiempo de ejecución?

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Suma esperada n(n+1)/2 menos la suma real (o XOR de índices y valores).

## Complejidad

O(n) tiempo, O(1) espacio
