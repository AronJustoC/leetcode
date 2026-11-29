# 1.6.18. Remove Element

**Sección:** Arrays  
**LeetCode:** [#27](https://leetcode.com/problems/remove-element/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

27. Remove Element
Dificultad: Easy

Dado un arreglo de enteros `nums` y un entero `val`, elimina todas las
apariciones de `val` en `nums` in-place. El orden de los elementos puede cambiar.
Luego devuelve el número de elementos en `nums` que no son iguales a `val`.

Considera que el número de elementos distintos de `val` es `k`. Para ser aceptado:
  - Cambia el arreglo `nums` de modo que los primeros `k` elementos contengan los
    elementos que no son iguales a `val`. Los elementos restantes no importan,
    ni el tamaño de `nums`.
  - Devuelve `k`.

Ejemplo 1:
  Input: nums = [3,2,2,3], val = 3
  Output: 2, nums = [2,2,_,_]
  Explicación: Tu función debe devolver k = 2, con los dos primeros elementos de
    nums siendo 2. No importa lo que dejes después de k.

Ejemplo 2:
  Input: nums = [0,1,2,2,3,0,4,2], val = 2
  Output: 5, nums = [0,1,4,0,3,_,_,_]
  Explicación: Tu función debe devolver k = 5, con los cinco primeros elementos
    de nums conteniendo 0, 0, 1, 3 y 4. Los cinco elementos pueden devolverse en
    cualquier orden.

Restricciones:
  - 0 <= nums.length <= 100
  - 0 <= nums[i] <= 50
  - 0 <= val <= 100

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Puntero de escritura copiando solo los elementos distintos de val.

## Complejidad

O(n) tiempo, O(1) espacio
