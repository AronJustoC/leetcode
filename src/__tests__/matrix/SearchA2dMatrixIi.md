# 1.10.4. Search a 2D Matrix II: explicación

Fuente: `/run/media/aron/32E46D85E46D4C63/leetcode/ejercicios/1.10-matrix/1.10.4-search-a-2d-matrix-ii/` (LeetCode #240, Medium).

## 1. Planteamiento y premisa

- Matriz `m x n` donde cada fila y cada columna están ordenadas de forma ascendente.
- Dado `target`, devolver si existe en la matriz.
- A diferencia del problema anterior, **no** hay relación entre el último de una fila y el primero de la siguiente, así que no sirve la búsqueda binaria plana.
- Restricciones: `1 <= n, m <= 300`, valores en `[-10^9, 10^9]`.

## 2. Enfoque

Partir de la **esquina superior derecha**. En ese punto:
- Si el valor es **mayor** que `target`, toda la columna actual es mayor (la columna está ordenada). Se descarta la columna: `col--`.
- Si el valor es **menor** que `target`, toda la fila actual es menor (la fila está ordenada). Se descarta la fila: `row++`.
- Si es igual, se encontró.

Cada paso descarta una fila o una columna, así que el número de pasos es como mucho `m + n`.

La esquina superior izquierda no sirve, porque desde ahí los dos caminos van a valores más grandes. La esquina superior derecha es el único punto donde cada comparación elimina una dirección.

## 3. Código de referencia

```ts
export function searchMatrix(matrix: number[][], target: number): boolean {
  let row = 0;
  let col = matrix[0].length - 1;
  while (row < matrix.length && col >= 0) {
    const val = matrix[row][col];
    if (val === target) return true;
    if (val > target) col--;
    else row++;
  }
  return false;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma; devuelve `boolean`.
2. **Línea 2**: `row` empieza en la fila 0 (arriba).
3. **Línea 3**: `col` empieza en la última columna (derecha).
4. **Línea 4**: mientras no se salga de la matriz por abajo ni por la izquierda.
5. **Línea 5**: lee el valor de la posición actual.
6. **Línea 6**: si coincide, devuelve `true`.
7. **Línea 7**: el valor es mayor; la columna actual ya no puede contener el target, así que se descarta moviéndose a la izquierda.
8. **Línea 8**: el valor es menor; la fila actual ya no puede contener el target, así que se baja.
9. **Línea 9**: cierra el bucle.
10. **Línea 10**: se recorrió la matriz sin encontrarlo.
11. **Línea 11**: cierra la función.

## 5. Paso a paso con ejemplo

Entrada:
```
 1  4  7 11 15
 2  5  8 12 19
 3  6  9 16 22
10 13 14 17 24
18 21 23 26 30
```
`target = 20` (debe ser `false`).

Posición inicial `(0,4)`:

1. `(0,4)` = 15. `15 < 20` → `row = 1`.
2. `(1,4)` = 19. `19 < 20` → `row = 2`.
3. `(2,4)` = 22. `22 > 20` → `col = 3`.
4. `(2,3)` = 16. `16 < 20` → `row = 3`.
5. `(3,3)` = 17. `17 < 20` → `row = 4`.
6. `(4,3)` = 26. `26 > 20` → `col = 2`.
7. `(4,2)` = 23. `23 > 20` → `col = 1`.
8. `(4,1)` = 21. `21 > 20` → `col = 0`.
9. `(4,0)` = 18. `18 < 20` → `row = 5`.
10. `row = 5` sale de la matriz → `false`.

Con `target = 5`, el recorrido se detiene antes, en `(1,1)`: `(0,4)=15 > 5` → `col=3`; ... hasta encontrar `5` en `(1,1)`, y devuelve `true`.

## 6. Complejidad

- **Tiempo**: O(m + n). Cada iteración incrementa `row` o decrementa `col`.
- **Espacio**: O(1).
