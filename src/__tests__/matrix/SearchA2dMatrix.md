# 1.10.3. Search a 2D Matrix: explicación

Fuente: `/run/media/aron/32E46D85E46D4C63/leetcode/ejercicios/1.10-matrix/1.10.3-search-a-2d-matrix/` (LeetCode #74, Medium).

## 1. Planteamiento y premisa

- Matriz `m x n` con dos propiedades: cada fila está ordenada de forma no decreciente, y el primer entero de cada fila es mayor que el último de la fila anterior.
- Dado `target`, devolver `true` si está en la matriz, `false` si no.
- Tiempo requerido: **O(log(m·n))**.
- Restricciones: `1 <= m, n <= 100`, valores en `[-10^4, 10^4]`.

## 2. Enfoque

Las propiedades hacen que, leída fila a fila, la matriz sea un **arreglo ordenado** de `m·n` elementos. Se aplica búsqueda binaria sobre índices `0..m·n-1`.

Cada índice plano `mid` se convierte a coordenadas con:
- fila = `floor(mid / n)`
- columna = `mid % n`

Así se consigue O(log(m·n)) sin aplanar la matriz ni usar memoria extra.

## 3. Código de referencia

```ts
export function searchMatrix(matrix: number[][], target: number): boolean {
  const m = matrix.length;
  const n = matrix[0].length;
  let lo = 0;
  let hi = m * n - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    const val = matrix[Math.floor(mid / n)][mid % n];
    if (val === target) return true;
    if (val < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return false;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma; devuelve `boolean`.
2. **Línea 2**: `m` es el número de filas.
3. **Línea 3**: `n` es el número de columnas.
4. **Línea 4**: `lo` es el inicio del rango de búsqueda en índices planos.
5. **Línea 5**: `hi` es el último índice válido, `m·n - 1`.
6. **Línea 6**: bucle mientras el rango no esté vacío.
7. **Línea 7**: `mid` es el punto medio. `>>> 1` divide entre 2 sin desbordar, como `floor((lo+hi)/2)`.
8. **Línea 8**: convierte `mid` a fila/columna y lee el valor.
9. **Línea 9**: encontrado; devuelve `true`.
10. **Línea 10**: el valor es menor; el target está a la derecha, así que se descarta la mitad izquierda.
11. **Línea 11**: el valor es mayor; el target está a la izquierda.
12. **Línea 12**: cierra el bucle.
13. **Línea 13**: si el rango se agotó, el target no está.
14. **Línea 14**: cierra la función.

## 5. Paso a paso con ejemplo

Entrada: `[[1,3,5,7],[10,11,16,20],[23,30,34,60]]`, `target = 13`.

Vista plana (índice: valor): `0:1 1:3 2:5 3:7 4:10 5:11 6:16 7:20 8:23 9:30 10:34 11:60`

Con `m=3`, `n=4`, `hi = 11`.

1. `lo=0, hi=11` → `mid=5` → fila 1, col 1 → `11`. `11 < 13` → `lo = 6`.
2. `lo=6, hi=11` → `mid=8` → fila 2, col 0 → `23`. `23 > 13` → `hi = 7`.
3. `lo=6, hi=7` → `mid=6` → fila 1, col 2 → `16`. `16 > 13` → `hi = 5`.
4. `lo=6 > hi=5` → sale del bucle.

Resultado: `false`, igual al esperado.

## 6. Complejidad

- **Tiempo**: O(log(m·n)). El rango se reduce a la mitad en cada iteración.
- **Espacio**: O(1). Solo índices y variables.
