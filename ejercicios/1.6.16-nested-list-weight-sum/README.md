# 1.6.16. Nested List Weight Sum

**Sección:** Arrays  
**LeetCode:** [#339](https://leetcode.com/problems/nested-list-weight-sum/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

339. Nested List Weight Sum
Dificultad: Medium

Se te da una lista anidada de enteros `nestedList`. Cada elemento es o bien un
entero o bien una lista cuyos elementos también pueden ser enteros u otras listas.

La profundidad de un entero es el número de listas dentro de las que se encuentra.
Por ejemplo, la lista anidada [1,[2,2],[[3],2],1] tiene el valor de cada entero
igual a su profundidad.

Devuelve la suma de cada entero en `nestedList` multiplicado por su profundidad.

Ejemplo 1:
  Input: nestedList = [[1,1],2,[1,1]]
  Output: 10
  Explicación: Cuatro 1 a profundidad 2, un 2 a profundidad 1.
    1*2 + 1*2 + 2*1 + 1*2 + 1*2 = 10.

Ejemplo 2:
  Input: nestedList = [1,[4,[6]]]
  Output: 27
  Explicación: Un 1 a profundidad 1, un 4 a profundidad 2 y un 6 a profundidad 3.
    1*1 + 4*2 + 6*3 = 27.

Ejemplo 3:
  Input: nestedList = [0]
  Output: 0

Restricciones:
  - 1 <= nestedList.length <= 50
  - Los valores de los enteros en la lista anidada están en el rango [-100, 100].
  - La profundidad máxima de cualquier entero es menor o igual a 50.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

DFS recursivo: los enteros suman valor × profundidad; las listas se recorren con profundidad + 1.

## Complejidad

O(n) tiempo, O(d) espacio
