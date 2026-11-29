# 1.4.4. Course Schedule II

**Sección:** Graphs  
**LeetCode:** [#210](https://leetcode.com/problems/course-schedule-ii/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

210. Course Schedule II
Dificultad: Media

Debes tomar un total de `numCourses` cursos, etiquetados de `0` a `numCourses - 1`.
Se te da un arreglo `prerequisites` donde `prerequisites[i] = [ai, bi]` indica que
debes tomar primero el curso `bi` si quieres tomar el curso `ai`.

Devuelve el orden de cursos que debes tomar para terminar todos los cursos. Si hay
muchas respuestas válidas, devuelve cualquiera de ellas. Si es imposible terminar
todos los cursos, devuelve un arreglo vacío.

Ejemplo 1:
  Input: numCourses = 2, prerequisites = [[1,0]]
  Output: [0,1]
  Explicación: Hay 2 cursos. Para tomar el curso 1 debes haber terminado el curso 0,
  por lo que el orden correcto es [0,1].

Ejemplo 2:
  Input: numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]
  Output: [0,2,1,3]
  Explicación: Para tomar el curso 3 debes terminar los cursos 1 y 2, y ambos
  requieren el curso 0. Un orden correcto es [0,1,2,3]; otro es [0,2,1,3].

Ejemplo 3:
  Input: numCourses = 1, prerequisites = []
  Output: [0]

Restricciones:
  - 1 <= numCourses <= 2000
  - 0 <= prerequisites.length <= numCourses * (numCourses - 1)
  - prerequisites[i].length == 2
  - 0 <= ai, bi < numCourses
  - ai != bi
  - Todos los pares [ai, bi] son distintos.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Kahn (BFS con grados de entrada) devolviendo el orden topológico; vacío si hay ciclo.

## Complejidad

O(V+E) tiempo, O(V+E) espacio
