/**
 * 207. Course Schedule
 * LeetCode: https://leetcode.com/problems/course-schedule/
 * Dificultad: Media
 *
 * Debes tomar un total de `numCourses` cursos, etiquetados de `0` a `numCourses - 1`.
 * Se te da un arreglo `prerequisites` donde `prerequisites[i] = [ai, bi]` indica que
 * debes tomar primero el curso `bi` si quieres tomar el curso `ai`.
 *
 * Por ejemplo, el par `[0, 1]` indica que para tomar el curso 0 primero debes tomar el curso 1.
 *
 * Devuelve `true` si puedes terminar todos los cursos. En caso contrario, devuelve `false`.
 *
 * Ejemplo 1:
 *   Input: numCourses = 2, prerequisites = [[1,0]]
 *   Output: true
 *   Explicación: Hay 2 cursos. Para tomar el curso 1 debes haber terminado el curso 0.
 *   Así que es posible.
 *
 * Ejemplo 2:
 *   Input: numCourses = 2, prerequisites = [[1,0],[0,1]]
 *   Output: false
 *   Explicación: Para tomar el curso 1 debes terminar el curso 0, y para tomar el
 *   curso 0 debes terminar el curso 1. Es imposible.
 *
 * Restricciones:
 *   - 1 <= numCourses <= 2000
 *   - 0 <= prerequisites.length <= 5000
 *   - prerequisites[i].length == 2
 *   - 0 <= ai, bi < numCourses
 *   - Todos los pares prerequisites[i] son únicos.
 */
export function canFinish(numCourses: number, prerequisites: number[][]): boolean {
  // TODO: escribe tu solución aquí
  void [numCourses, prerequisites];
  throw new Error('Not implemented');
}
