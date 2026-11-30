# 1.4.5. Number of Islands (LeetCode #200)

## 1. Planteamiento y premisa

- Matriz binaria `grid` de `m x n` con `'1'` (tierra) y `'0'` (agua).
- Una isla es un grupo de tierras conectadas horizontal o verticalmente (no diagonal).
- Devolver el número de islas.
- Restricciones: `1 <= m, n <= 300`, valores `'0'` o `'1'`.

## 2. Enfoque

Recorrer la grilla celda por celda. Al encontrar una tierra `'1'` que no se haya visitado, esa celda pertenece a una isla nueva: se cuenta 1 y se "hunde" toda su isla con una búsqueda (DFS o BFS) que marca todas las tierras conectadas como visitadas.

Así cada isla se cuenta una sola vez, porque al terminar su búsqueda todas sus celdas quedan marcadas.

Aquí se usa DFS iterativo con una pila (`stack`) y una matriz `visited`. La matriz evita modificar la entrada `grid`.

## 3. Código de referencia

```ts
export function numIslands(grid: string[][]): number {
  const m = grid.length;
  const n = grid[0].length;
  const visited = Array.from({ length: m }, () => new Array<boolean>(n).fill(false));
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let islands = 0;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] !== '1' || visited[r][c]) continue;
      islands++;
      const stack: number[][] = [[r, c]];
      visited[r][c] = true;
      while (stack.length > 0) {
        const [y, x] = stack.pop()!;
        for (const [dy, dx] of dirs) {
          const ny = y + dy;
          const nx = x + dx;
          if (ny < 0 || ny >= m || nx < 0 || nx >= n) continue;
          if (grid[ny][nx] !== '1' || visited[ny][nx]) continue;
          visited[ny][nx] = true;
          stack.push([ny, nx]);
        }
      }
    }
  }
  return islands;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Recibe la grilla y devuelve el número de islas.
2. **Línea 2**: número de filas.
3. **Línea 3**: número de columnas, tomado de la primera fila (las filas tienen igual longitud).
4. **Línea 4**: matriz `m x n` de visitados, inicializada en `false`.
5. **Línea 5**: los 4 vecinos: abajo, arriba, derecha, izquierda.
6. **Línea 6**: contador de islas.
7. **Línea 7**: recorre las filas.
8. **Línea 8**: recorre las columnas.
9. **Línea 9**: se ignora el agua y las celdas ya visitadas.
10. **Línea 10**: la celda es tierra nueva: aparece una isla.
11. **Línea 11**: pila con la celda de arranque.
12. **Línea 12**: marca la celda de arranque como visitada antes de meterla en la pila, para no añadirla dos veces.
13. **Línea 13**: mientras queden tierras por explorar de esta isla.
14. **Línea 14**: saca una celda de la pila.
15. **Línea 15**: revisa sus 4 vecinos.
16. **Línea 16**: coordenadas del vecino `ny`.
17. **Línea 17**: coordenadas del vecino `nx`.
18. **Línea 18**: descarta vecinos fuera de la grilla.
19. **Línea 19**: descarta vecinos que sean agua o ya visitados.
20. **Línea 20**: marca el vecino como visitado.
21. **Línea 21**: lo añade a la pila para explorar después.
22. **Línea 22**: cierre del `for` de vecinos.
23. **Línea 23**: cierre del `while`: la isla está completa.
24. **Línea 24**: cierre del `for` de columnas.
25. **Línea 25**: cierre del `for` de filas.
26. **Línea 26**: número total de islas.
27. **Línea 27**: cierre de la función.

Nota: la línea 14 usa `!` (non-null assertion). Es seguro porque el `while` solo entra si `stack.length > 0`.

## 5. Paso a paso con un ejemplo

Grilla pequeña de 3 x 3 (no es el ejemplo del enunciado, para que quepa en la tabla):

```
1 1 0
0 1 0
0 0 1
```

Estado inicial: `islands = 0`, todo `visited = false`.

| Paso | Celda de inicio o extraída | Acción | Pila | islands |
|---|---|---|---|---|
| 1 | (0,0) es '1' sin visitar | Nueva isla, marca (0,0) | [(0,0)] | 1 |
| 2 | sale (0,0) | Vecino (0,1) es '1': marca y añade. (1,0) es '0' | [(0,1)] | 1 |
| 3 | sale (0,1) | Vecino (1,1) es '1': marca y añade. (0,2) es '0' | [(1,1)] | 1 |
| 4 | sale (1,1) | Vecinos (1,0), (1,2), (2,1) son '0'. (0,1) ya visitado | [] | 1 |
| 5 | recorrido continúa, (2,2) es '1' sin visitar | Nueva isla, marca (2,2). Sin vecinos de tierra | [] | 2 |

Resultado: **2** (la isla `{(0,0),(0,1),(1,1)}` y la isla `{(2,2)}`).

## 6. Complejidad

- **Tiempo**: O(m·n). Cada celda se visita y se revisa a lo sumo una vez, con 4 vecinos por celda.
- **Espacio**: O(m·n) para `visited`, y en el peor caso la pila también puede llegar a O(m·n).
