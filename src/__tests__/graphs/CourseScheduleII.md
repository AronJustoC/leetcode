# 1.4.4. Course Schedule II (LeetCode #210)

## 1. Planteamiento y premisa

- Mismo escenario que Course Schedule: `numCourses` cursos y pares `[ai, bi]` (`bi` antes que `ai`).
- Devolver un orden válido para tomar todos los cursos. Si hay varias respuestas, vale cualquiera.
- Si es imposible (hay ciclo), devolver un arreglo vacío `[]`.
- Restricciones: `1 <= numCourses <= 2000`, `prerequisites.length <= numCourses * (numCourses - 1)`, pares distintos.

## 2. Enfoque

Es un **ordenamiento topológico**, que existe solo si el grafo dirigido es acíclico (DAG). Se usa Kahn:

- Igual que en Course Schedule, calcular `inDegree` y encolar los cursos sin prerrequisitos.
- Cada curso que sale de la cola se añade al resultado `order`. Así `order` ya es el orden en que se toman los cursos.
- Al final, si `order.length === numCourses`, `order` es válido. Si no, hay ciclo y se devuelve `[]`.

La diferencia respecto a 1.4.2 es que aquí se guarda el orden, no solo el conteo. La cola es el propio arreglo `order`, con un índice `head` para avanzar.

## 3. Código de referencia

```ts
export function findOrder(numCourses: number, prerequisites: number[][]): number[] {
  const graph: number[][] = Array.from({ length: numCourses }, () => []);
  const inDegree = new Array<number>(numCourses).fill(0);
  for (const [course, prereq] of prerequisites) {
    graph[prereq].push(course);
    inDegree[course]++;
  }
  const order: number[] = [];
  for (let i = 0; i < numCourses; i++) {
    if (inDegree[i] === 0) order.push(i);
  }
  for (let head = 0; head < order.length; head++) {
    const node = order[head];
    for (const next of graph[node]) {
      inDegree[next]--;
      if (inDegree[next] === 0) order.push(next);
    }
  }
  return order.length === numCourses ? order : [];
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Devuelve el orden de cursos o `[]`.
2. **Línea 2**: lista de adyacencia. `graph[x]` son los cursos que requieren `x`.
3. **Línea 3**: `inDegree[i]` cuenta los prerrequisitos pendientes de `i`.
4. **Línea 4**: recorre cada par `[course, prereq]`.
5. **Línea 5**: arista `prereq -> course`.
6. **Línea 6**: `course` tiene un prerrequisito más.
7. **Línea 7**: cierre del `for`.
8. **Línea 8**: `order` es la cola y, a la vez, el resultado.
9. **Línea 9**: busca cursos sin prerrequisitos.
10. **Línea 10**: los añade al orden inicial.
11. **Línea 11**: cierre del `for`.
12. **Línea 12**: recorre `order` con `head` como puntero de lectura. Crece mientras se añaden elementos.
13. **Línea 13**: curso actual.
14. **Línea 14**: recorre los cursos que dependen de él.
15. **Línea 15**: se resta una dependencia pendiente.
16. **Línea 16**: si el curso ya no tiene pendientes, se añade al final de `order`.
17. **Línea 17**: cierre del `for` interno.
18. **Línea 18**: cierre del `for` externo.
19. **Línea 19**: si `order` tiene los `numCourses` cursos, es un orden válido. Si no, hay ciclo y se devuelve `[]`.
20. **Línea 20**: cierre de la función.

## 5. Paso a paso con un ejemplo

Entrada del enunciado (Ejemplo 2): `numCourses = 4`, `prerequisites = [[1,0],[2,0],[3,1],[3,2]]`.

Grafo: `0 -> [1, 2]`, `1 -> [3]`, `2 -> [3]`, `3 -> []`. `inDegree = [0, 1, 1, 2]`.

Estado inicial: `order = [0]` (solo el curso 0 tiene `inDegree 0`).

| head | node | Dependientes | inDegree tras la actualización | order |
|---|---|---|---|---|
| 0 | 0 | 1 y 2 bajan a 0, ambos se añaden | [0, 0, 0, 2] | [0, 1, 2] |
| 1 | 1 | 3 baja a 1 | [0, 0, 0, 1] | [0, 1, 2] |
| 2 | 2 | 3 baja a 0, se añade | [0, 0, 0, 0] | [0, 1, 2, 3] |
| 3 | 3 | sin dependientes | sin cambios | [0, 1, 2, 3] |

`order.length = 4 === numCourses`, resultado: **[0, 1, 2, 3]**. El enunciado también acepta [0, 2, 1, 3], porque los cursos 1 y 2 quedan libres a la vez.

Caso imposible (ejemplo de Course Schedule, `numCourses = 2`, `[[1,0],[0,1]]`): `order` queda vacío, `0 !== 2`, devuelve **[]**.

## 6. Complejidad

- **Tiempo**: O(V + E), con V = `numCourses` y E = `prerequisites.length`.
- **Espacio**: O(V + E) por la lista de adyacencia, `inDegree` y `order`.
