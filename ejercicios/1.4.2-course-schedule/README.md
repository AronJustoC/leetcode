# 1.4.2. Course Schedule

**Sección:** Graphs  
**LeetCode:** [#207](https://leetcode.com/problems/course-schedule/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

207. Course Schedule
Dificultad: Media

Debes tomar un total de `numCourses` cursos, etiquetados de `0` a `numCourses - 1`.
Se te da un arreglo `prerequisites` donde `prerequisites[i] = [ai, bi]` indica que
debes tomar primero el curso `bi` si quieres tomar el curso `ai`.

Por ejemplo, el par `[0, 1]` indica que para tomar el curso 0 primero debes tomar el curso 1.

Devuelve `true` si puedes terminar todos los cursos. En caso contrario, devuelve `false`.

Ejemplo 1:
  Input: numCourses = 2, prerequisites = [[1,0]]
  Output: true
  Explicación: Hay 2 cursos. Para tomar el curso 1 debes haber terminado el curso 0.
  Así que es posible.

Ejemplo 2:
  Input: numCourses = 2, prerequisites = [[1,0],[0,1]]
  Output: false
  Explicación: Para tomar el curso 1 debes terminar el curso 0, y para tomar el
  curso 0 debes terminar el curso 1. Es imposible.

Restricciones:
  - 1 <= numCourses <= 2000
  - 0 <= prerequisites.length <= 5000
  - prerequisites[i].length == 2
  - 0 <= ai, bi < numCourses
  - Todos los pares prerequisites[i] son únicos.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Detectar ciclo en grafo dirigido con Kahn (grados de entrada): si se procesan menos de n cursos, hay ciclo.

## Complejidad

O(V+E) tiempo, O(V+E) espacio
