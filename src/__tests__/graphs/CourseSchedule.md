# 1.4.2. Course Schedule (LeetCode #207)

## 1. Planteamiento y premisa

- Hay `numCourses` cursos (`0` a `numCourses - 1`).
- `prerequisites[i] = [ai, bi]` significa: para tomar `ai` primero hay que tomar `bi`.
- Devolver `true` si es posible tomar todos los cursos, `false` si hay dependencias circulares.
- Restricciones: `1 <= numCourses <= 2000`, `prerequisites.length <= 5000`, pares únicos.

## 2. Enfoque

El problema es detectar **ciclos en un grafo dirigido**: `bi -> ai`. Si hay ciclo, existe un curso que depende de sí mismo y no se puede completar.

Se usa el algoritmo de **Kahn** (ordenamiento topológico por BFS):

- Calcular el grado de entrada (`inDegree`) de cada curso: cuántos prerrequisitos le faltan.
- Encolar los cursos con grado 0 (sin prerrequisitos pendientes).
- Procesar la cola: al "tomar" un curso, se reduce el grado de sus dependientes. Los que lleguen a 0 entran a la cola.
- Si se procesan los `numCourses` cursos, no hay ciclo. Si quedan cursos sin procesar, están atrapados en un ciclo.

## 3. Código de referencia

```ts
export function canFinish(numCourses: number, prerequisites: number[][]): boolean {
  const graph: number[][] = Array.from({ length: numCourses }, () => []);
  const inDegree = new Array<number>(numCourses).fill(0);
  for (const [course, prereq] of prerequisites) {
    graph[prereq].push(course);
    inDegree[course]++;
  }
  const queue: number[] = [];
  for (let i = 0; i < numCourses; i++) {
    if (inDegree[i] === 0) queue.push(i);
  }
  let head = 0;
  let processed = 0;
  while (head < queue.length) {
    const node = queue[head++];
    processed++;
    for (const next of graph[node]) {
      inDegree[next]--;
      if (inDegree[next] === 0) queue.push(next);
    }
  }
  return processed === numCourses;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Devuelve `true` si todos los cursos son completables.
2. **Línea 2**: lista de adyacencia vacía por curso. `graph[x]` guarda los cursos que dependen de `x`.
3. **Línea 3**: `inDegree[i] = 0`. Cuenta los prerrequisitos pendientes de cada curso.
4. **Línea 4**: recorre cada par `[course, prereq]`.
5. **Línea 5**: arista `prereq -> course` en el grafo.
6. **Línea 6**: `course` tiene un prerrequisito más pendiente.
7. **Línea 7**: cierre del `for`.
8. **Línea 8**: cola de cursos listos para tomar.
9. **Línea 9**: busca cursos sin prerrequisitos.
10. **Línea 10**: los encola.
11. **Línea 11**: cierre del `for`.
12. **Línea 12**: puntero de lectura de la cola (evita `shift()`, que es O(n)).
13. **Línea 13**: contador de cursos procesados.
14. **Línea 14**: mientras queden cursos listos.
15. **Línea 15**: saca el siguiente curso.
16. **Línea 16**: lo cuenta como tomado.
17. **Línea 17**: recorre los cursos que dependen de `node`.
18. **Línea 18**: `node` está tomado, así que se resta una dependencia.
19. **Línea 19**: si ya no tiene pendientes, entra a la cola.
20. **Línea 20**: cierre del `for` interno.
21. **Línea 21**: cierre del `while`.
22. **Línea 22**: si se procesaron todos, no hay ciclo.
23. **Línea 23**: cierre de la función.

## 5. Paso a paso con un ejemplo

Entrada del enunciado (caso imposible): `numCourses = 2`, `prerequisites = [[1,0],[0,1]]`.

1. Construcción: `graph[0] = [1]`, `graph[1] = [0]`. `inDegree = [1, 1]`.
2. Cola inicial: ningún curso tiene `inDegree 0`. Cola = `[]`.
3. Bucle: la cola está vacía, no entra. `processed = 0`.
4. `0 === 2`? No. Resultado: **false**. Los cursos 0 y 1 se esperan mutuamente.

Caso posible (`numCourses = 2`, `prerequisites = [[1,0]]`):

| Paso | Cola | Curso tomado | inDegree | processed |
|---|---|---|---|---|
| Inicio | [0] | - | [0, 1] | 0 |
| 1 | [] tras sacar 0; 1 entra | 0 | [0, 0] | 1 |
| 2 | [1] se procesa | 1 | [0, 0] | 2 |

`2 === 2` → **true**.

## 6. Complejidad

- **Tiempo**: O(V + E), con V = `numCourses` y E = `prerequisites.length`.
- **Espacio**: O(V + E) por la lista de adyacencia y los arreglos auxiliares.
