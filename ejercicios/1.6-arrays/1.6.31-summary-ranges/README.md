# 1.6.31. Summary Ranges

**Sección:** Arrays  
**LeetCode:** [#228](https://leetcode.com/problems/summary-ranges/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

228. Summary Ranges
Dificultad: Easy

Se te da un arreglo de enteros ordenado y sin duplicados `nums`.

Un rango [a,b] es el conjunto de todos los enteros desde a hasta b (inclusive).

Devuelve la lista ordenada más pequeña de rangos que cubra exactamente todos los
números del arreglo. Es decir, cada elemento de `nums` está cubierto por
exactamente uno de los rangos, y no existe ningún entero x tal que x esté en uno
de los rangos pero no en `nums`.

Cada rango [a,b] de la lista debe mostrarse como:
  - "a->b" si a != b
  - "a" si a == b

Ejemplo 1:
  Input: nums = [0,1,2,4,5,7]
  Output: ["0->2","4->5","7"]
  Explicación: Los rangos son:
    [0,2] --> "0->2"
    [4,5] --> "4->5"
    [7,7] --> "7"

Ejemplo 2:
  Input: nums = [0,2,3,4,6,8,9]
  Output: ["0","2->4","6","8->9"]
  Explicación: Los rangos son:
    [0,0] --> "0"
    [2,4] --> "2->4"
    [6,6] --> "6"
    [8,9] --> "8->9"

Restricciones:
  - 0 <= nums.length <= 20
  - -2^31 <= nums[i] <= 2^31 - 1
  - Todos los valores de nums son únicos.
  - nums está ordenado en orden ascendente.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Recorrer tramos consecutivos: abrir un rango y cerrarlo al romperse la secuencia.

## Complejidad

O(n) tiempo, O(1) espacio extra
