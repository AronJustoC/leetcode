# 1.6.7. 3Sum

**Sección:** Arrays  
**LeetCode:** [#15](https://leetcode.com/problems/3sum/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

15. 3Sum
Dificultad: Medium

Dado un arreglo de enteros `nums`, devuelve todas las tripletas
[nums[i], nums[j], nums[k]] tales que i != j, i != k, j != k, y
nums[i] + nums[j] + nums[k] == 0.

Observa que el conjunto solución no debe contener tripletas duplicadas.

Ejemplo 1:
  Input: nums = [-1,0,1,2,-1,-4]
  Output: [[-1,-1,2],[-1,0,1]]
  Explicación:
    nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0.
    nums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0.
    nums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0.
    Las tripletas distintas son [-1,0,1] y [-1,-1,2].
    El orden de la salida y el orden de las tripletas no importa.

Ejemplo 2:
  Input: nums = [0,1,1]
  Output: []
  Explicación: La única tripleta posible no suma 0.

Ejemplo 3:
  Input: nums = [0,0,0]
  Output: [[0,0,0]]
  Explicación: La única tripleta posible suma 0.

Restricciones:
  - 3 <= nums.length <= 3000
  - -10^5 <= nums[i] <= 10^5

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Ordenar, fijar i y dos punteros; saltar valores repetidos para no duplicar tripletas.

## Complejidad

O(n²) tiempo, O(1) espacio
