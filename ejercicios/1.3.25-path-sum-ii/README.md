# 1.3.25. Path Sum II

**Sección:** Trees  
**Código:** [solution.ts](solution.ts)

## Enunciado

113. Path Sum II
Dificultad: Media

Dada la raíz `root` de un árbol binario y un entero `targetSum`, devuelve
todos los caminos raíz-hoja donde la suma de los valores de los nodos del
camino es igual a `targetSum`. Cada camino se devuelve como una lista de los
valores de los nodos, no como referencias a nodos.

Un camino raíz-hoja empieza en la raíz y termina en cualquier hoja.
Una hoja es un nodo sin hijos.

Ejemplo 1:
  Input: root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22
  Output: [[5,4,11,2],[5,8,4,5]]
  Explicación: Hay dos caminos cuya suma es 22:
    5 + 4 + 11 + 2 = 22
    5 + 8 + 4 + 5 = 22

Ejemplo 2:
  Input: root = [1,2,3], targetSum = 5
  Output: []

Ejemplo 3:
  Input: root = [1,2], targetSum = 0
  Output: []

Restricciones:
  - El número de nodos está en el rango [0, 5000].
  - -1000 <= Node.val <= 1000
  - -1000 <= targetSum <= 1000

## Enfoque

DFS con camino acumulado y resto; se guarda una copia de cada camino cuya suma llega al objetivo en una hoja.

## Complejidad

O(n²) peor caso, O(h) espacio
