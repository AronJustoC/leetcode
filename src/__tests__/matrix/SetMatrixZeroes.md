# 1.10.2. Set Matrix Zeroes: explicación

Fuente: `/run/media/aron/32E46D85E46D4C63/leetcode/ejercicios/1.10-matrix/1.10.2-set-matrix-zeroes/` (LeetCode #73, Medium).

## 1. Planteamiento y premisa

- Matriz `m x n` de enteros. Si un elemento es `0`, toda su fila y su columna deben quedar en `0`.
- Debe hacerse **in-place**.
- Restricciones: `1 <= m, n <= 200`, valores de 32 bits con signo.
- Follow-up: se pide idear una solución con **espacio constante**. Usar arrays auxiliares de filas y columnas es O(m+n) y no basta.

## 2. Enfoque

Usar la **primera fila** y la **primera columna** como marcadores de qué filas y columnas deben ponerse a cero. Así no hace falta espacio extra.

Como esas dos líneas también sirven de marcadores, hay que registrar antes si originalmente tenían ceros (`firstRowZero`, `firstColZero`). Se procesan al final.

Orden de trabajo:
1. Guardar si la primera fila y la primera columna tienen ceros.
2. Usar el interior (`i>=1, j>=1`) para marcar en la primera fila/columna.
3. Poner a cero el interior según esas marcas.
4. Aplicar los ceros de la primera fila y columna si estaban marcados.

## 3. Código de referencia

```ts
export function setZeroes(matrix: number[][]): void {
  const m = matrix.length;
  const n = matrix[0].length;
  let firstRowZero = false;
  let firstColZero = false;
  for (let j = 0; j < n; j++) if (matrix[0][j] === 0) firstRowZero = true;
  for (let i = 0; i < m; i++) if (matrix[i][0] === 0) firstColZero = true;
  for (let i = 1; i < m; i++)
    for (let j = 1; j < n; j++)
      if (matrix[i][j] === 0) { matrix[i][0] = 0; matrix[0][j] = 0; }
  for (let i = 1; i < m; i++)
    for (let j = 1; j < n; j++)
      if (matrix[i][0] === 0 || matrix[0][j] === 0) matrix[i][j] = 0;
  if (firstRowZero) for (let j = 0; j < n; j++) matrix[0][j] = 0;
  if (firstColZero) for (let i = 0; i < m; i++) matrix[i][0] = 0;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma; modifica la matriz in-place y no devuelve nada.
2. **Línea 2**: `m` es el número de filas.
3. **Línea 3**: `n` es el número de columnas, tomado de la primera fila.
4. **Línea 4**: `firstRowZero` registra si la fila 0 tiene algún cero original. Hace falta porque la fila 0 se usará como marcador.
5. **Línea 5**: `firstColZero` hace lo mismo para la columna 0.
6. **Línea 6**: revisa la fila 0; si hay un cero, activa `firstRowZero`.
7. **Línea 7**: revisa la columna 0; si hay un cero, activa `firstColZero`.
8. **Línea 8**: recorre el interior (`i>=1`).
9. **Línea 9**: recorre el interior (`j>=1`).
10. **Línea 10**: si `matrix[i][j]` es cero, marca su fila (en la columna 0) y su columna (en la fila 0).
11. **Línea 11**: segunda pasada sobre el interior.
12. **Línea 12**: idem, columnas `j>=1`.
13. **Línea 13**: si la fila `i` o la columna `j` está marcada, pone la celda a cero. Las marcas de la fila 0 y columna 0 aún no se han aplicado, así que no se confunden con ceros nuevos.
14. **Línea 14**: aplica los ceros a la fila 0 si lo indicaba `firstRowZero`.
15. **Línea 15**: aplica los ceros a la columna 0 si lo indicaba `firstColZero`.
16. **Línea 16**: cierra la función.

## 5. Paso a paso con ejemplo

Entrada: `[[0,1,2,0],[3,4,5,2],[1,3,1,5]]`

Estado inicial:
```
0 1 2 0
3 4 5 2
1 3 1 5
```

1. **Líneas 4-5**: `firstRowZero = true` (ceros en `(0,0)` y `(0,3)`), `firstColZero = true` (cero en `(0,0)`).
2. **Líneas 8-10**: el interior no tiene ceros, no se marca nada.
3. **Líneas 11-13**: para `j=3`, `matrix[0][3]` es 0, así que se pone a cero la columna 3 del interior:
```
0 1 2 0
3 4 5 0
1 3 1 0
```
4. **Línea 14**: `firstRowZero` → fila 0 completa a cero: `[0,0,0,0]`.
5. **Línea 15**: `firstColZero` → columna 0 a cero:
```
0 0 0 0
0 4 5 0
0 3 1 0
```

Resultado: `[[0,0,0,0],[0,4,5,0],[0,3,1,0]]`, igual al esperado.

## 6. Complejidad

- **Tiempo**: O(m·n). Hasta cuatro recorridos completos de la matriz.
- **Espacio**: O(1). Solo dos booleanos y contadores; la primera fila y columna sirven de marcas.
