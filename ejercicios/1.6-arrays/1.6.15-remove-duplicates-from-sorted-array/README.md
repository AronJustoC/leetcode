# 1.6.15. Remove Duplicates from Sorted Array

**Sección:** Arrays  
**LeetCode:** [#26](https://leetcode.com/problems/remove-duplicates-from-sorted-array/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

26. Remove Duplicates from Sorted Array
Dificultad: Easy

Dado un arreglo de enteros `nums` ordenado en orden no decreciente, elimina los
duplicados in-place de modo que cada elemento único aparezca solo una vez. El
orden relativo de los elementos debe mantenerse. Luego devuelve el número de
elementos únicos en `nums`.

Considera que el número de elementos únicos de `nums` es `k`. Para ser aceptado:
  - Cambia el arreglo `nums` de modo que los primeros `k` elementos contengan los
    elementos únicos en el orden en que estaban originalmente. Los elementos
    restantes de `nums` no son importantes, ni tampoco el tamaño de `nums`.
  - Devuelve `k`.

Ejemplo 1:
  Input: nums = [1,1,2]
  Output: 2, nums = [1,2,_]
  Explicación: Tu función debe devolver k = 2, con los dos primeros elementos de
    nums siendo 1 y 2 respectivamente. No importa lo que dejes después de k.

Ejemplo 2:
  Input: nums = [0,0,1,1,1,2,2,3,3,4]
  Output: 5, nums = [0,1,2,3,4,_,_,_,_,_]
  Explicación: Tu función debe devolver k = 5, con los cinco primeros elementos
    de nums siendo 0, 1, 2, 3 y 4 respectivamente.

Restricciones:
  - 1 <= nums.length <= 3 * 10^4
  - -100 <= nums[i] <= 100
  - nums está ordenado en orden no decreciente.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Dos punteros: escribir cada valor nuevo en la posición de escritura.

## Complejidad

O(n) tiempo, O(1) espacio
