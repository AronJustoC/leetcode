# 1.6.24. Product of Array Except Self

**Sección:** Arrays  
**LeetCode:** [#238](https://leetcode.com/problems/product-of-array-except-self/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

238. Product of Array Except Self
Dificultad: Medium

Dado un arreglo de enteros `nums`, devuelve un arreglo `answer` tal que
answer[i] sea igual al producto de todos los elementos de `nums` excepto nums[i].

Se garantiza que el producto de cualquier prefijo o sufijo de `nums` cabe en un
entero de 32 bits.

Debes escribir un algoritmo que se ejecute en tiempo O(n) y sin usar la
operación de división.

Ejemplo 1:
  Input: nums = [1,2,3,4]
  Output: [24,12,8,6]

Ejemplo 2:
  Input: nums = [-1,1,0,-3,3]
  Output: [0,0,9,0,0]

Restricciones:
  - 2 <= nums.length <= 10^5
  - -30 <= nums[i] <= 30
  - La entrada se genera de forma que answer[i] está garantizado que cabe en un
    entero de 32 bits.

Follow-up: ¿Puedes resolver el problema con O(1) de espacio extra? (El arreglo de
salida no cuenta como espacio extra para el análisis de complejidad espacial.)

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Producto de prefijos por la izquierda y luego de sufijos por la derecha, sin usar división.

## Complejidad

O(n) tiempo, O(1) espacio extra
