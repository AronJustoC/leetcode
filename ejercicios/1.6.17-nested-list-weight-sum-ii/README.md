# 1.6.17. Nested List Weight Sum II

**Sección:** Arrays  
**Código:** [solution.ts](solution.ts)

## Enunciado

364. Nested List Weight Sum II
Dificultad: Medium

Se te da una lista anidada de enteros `nestedList`. Cada elemento es o bien un
entero o bien una lista cuyos elementos también pueden ser enteros u otras listas.

La profundidad de un entero es el número de listas dentro de las que se encuentra.
Sea `maxDepth` la profundidad máxima de cualquier entero.

El peso de un entero es maxDepth - (la profundidad del entero) + 1.

Devuelve la suma de cada entero en `nestedList` multiplicado por su peso.

Ejemplo 1:
  Input: nestedList = [[1,1],2,[1,1]]
  Output: 8
  Explicación: Cuatro 1 con peso 1, un 2 con peso 2.
    1*1 + 1*1 + 2*2 + 1*1 + 1*1 = 8

Ejemplo 2:
  Input: nestedList = [1,[4,[6]]]
  Output: 17
  Explicación: Un 1 con peso 3, un 4 con peso 2 y un 6 con peso 1.
    1*3 + 4*2 + 6*1 = 17

Restricciones:
  - 1 <= nestedList.length <= 50
  - Los valores de los enteros en la lista anidada están en el rango [-100, 100].
  - La profundidad máxima de cualquier entero es menor o igual a 50.
  - No hay listas vacías.

## Enfoque

Peso invertido: calcular la profundidad máxima y acumular la suma nivel por nivel.

## Complejidad

O(n) tiempo, O(d) espacio
