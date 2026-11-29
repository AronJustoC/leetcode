# 1.6.1. 2 Sum II - Input Array Is Sorted

**Sección:** Arrays  
**LeetCode:** [#167](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

167. Two Sum II - Input Array Is Sorted
Dificultad: Medium

Dado un arreglo de enteros `numbers` indexado desde 1 y ordenado de forma no
decreciente, encuentra dos números tales que sumen un número `target` específico.
Sean estos números numbers[index1] y numbers[index2] donde
1 <= index1 < index2 <= numbers.length.

Devuelve los índices de los dos números, index1 e index2, sumando uno a cada uno,
como un arreglo de enteros [index1, index2] de longitud 2.

Los tests se generan de forma que existe exactamente una solución. No puedes usar
el mismo elemento dos veces. Tu solución debe usar solo espacio extra constante.

Ejemplo 1:
  Input: numbers = [2,7,11,15], target = 9
  Output: [1,2]
  Explicación: La suma de 2 y 7 es 9. Por lo tanto index1 = 1, index2 = 2.

Ejemplo 2:
  Input: numbers = [2,3,4], target = 6
  Output: [1,3]

Ejemplo 3:
  Input: numbers = [-1,0], target = -1
  Output: [1,2]

Restricciones:
  - 2 <= numbers.length <= 3 * 10^4
  - -1000 <= numbers[i] <= 1000
  - numbers está ordenado en orden no decreciente.
  - -1000 <= target <= 1000
  - Los tests se generan de forma que existe exactamente una solución.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Array ordenado: punteros izquierdo y derecho que se acercan según la suma.

## Complejidad

O(n) tiempo, O(1) espacio
