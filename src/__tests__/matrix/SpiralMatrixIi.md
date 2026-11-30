# 1.10.6. Spiral Matrix II: explicación

Fuente: `/run/media/aron/32E46D85E46D4C63/leetcode/ejercicios/1.10-matrix/1.10.6-spiral-matrix-ii/` (LeetCode #59, Medium).

## 1. Planteamiento y premisa

- Dado `n`, generar una matriz `n x n` con los números de `1` a `n²` en orden espiral.
- Restricción: `1 <= n <= 20`.

## 2. Enfoque

Es el recorrido espiral del problema anterior, pero en lugar de leer, se **escribe** un contador creciente. Se usan los mismos cuatro límites (`top`, `bottom`, `left`, `right`) y se contraen tras cada lado.

## 3. Código de referencia

```ts
export function generateMatrix(n: number): number[][] {
  const matrix: number[][] = Array.from({ length: n }, () => new Array<number>(n).fill(0));
  let top = 0, bottom = n - 1, left = 0, right = n - 1;
  let counter = 1;
  while (top <= bottom && left <= right) {
    for (let j = left; j <= right; j++) matrix[top][j] = counter++;
    top++;
    for (let i = top; i <= bottom; i++) matrix[i][right] = counter++;
    right--;
    if (top <= bottom) {
      for (let j = right; j >= left; j--) matrix[bottom][j] = counter++;
      bottom--;
    }
    if (left <= right) {
      for (let i = bottom; i >= top; i--) matrix[i][left] = counter++;
      left++;
    }
  }
  return matrix;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma; recibe `n` y devuelve la matriz.
2. **Línea 2**: crea `n` filas, cada una con `n` ceros. `Array.from` evita que todas las filas compartan la misma referencia.
3. **Línea 3**: inicializa los cuatro límites con los bordes de una matriz `n x n`.
4. **Línea 4**: `counter` es el siguiente valor a escribir, empieza en 1.
5. **Línea 5**: continúa mientras el rango sea válido.
6. **Línea 6**: escribe el lado superior, de izquierda a derecha, y sube `counter` en cada paso.
7. **Línea 7**: la fila superior ya está llena; se baja el límite.
8. **Línea 8**: escribe el lado derecho, de arriba hacia abajo.
9. **Línea 9**: la columna derecha ya está llena; se mueve el límite hacia dentro.
10. **Línea 10**: solo si queda al menos una fila, evita escribir la fila superior dos veces.
11. **Línea 11**: escribe el lado inferior, de derecha a izquierda.
12. **Línea 12**: la fila inferior ya está llena; se sube el límite.
13. **Línea 13**: cierra la comprobación.
14. **Línea 14**: solo si queda al menos una columna, evita escribir la columna derecha dos veces.
15. **Línea 15**: escribe el lado izquierdo, de abajo hacia arriba.
16. **Línea 16**: la columna izquierda ya está llena; se mueve el límite hacia dentro.
17. **Línea 17**: cierra la comprobación.
18. **Línea 18**: cierra el bucle; se ha completado un anillo.
19. **Línea 19**: devuelve la matriz rellena.
20. **Línea 20**: cierra la función.

## 5. Paso a paso con ejemplo

Entrada: `n = 3`.

Estado inicial (ceros):
```
0 0 0
0 0 0
0 0 0
```

1. **Lado superior** (línea 6): fila 0 → `1 2 3`. `top=1`.
```
1 2 3
0 0 0
0 0 0
```
2. **Lado derecho** (línea 8): columna 2, filas 1-2 → `4, 5`. `right=1`.
```
1 2 3
0 0 4
0 0 5
```
3. **Lado inferior** (línea 11): fila 2, columnas 1→0 → `6, 7`. `bottom=1`.
```
1 2 3
0 0 4
7 6 5
```
4. **Lado izquierdo** (línea 15): columna 0, fila 1 → `8`. `left=1`.
```
1 2 3
8 0 4
7 6 5
```
5. **Segunda vuelta**: `top=1, bottom=1, left=1, right=1`. Lado superior: fila 1, columna 1 → `9`. Los demás lados no se ejecutan por las comprobaciones.
```
1 2 3
8 9 4
7 6 5
```

Resultado: `[[1,2,3],[8,9,4],[7,6,5]]`, igual al esperado.

Caso borde `n = 1`: la primera vuelta escribe `1` en `(0,0)`, después `top=1 > bottom=0` y `left=0 > right=-1`, así que sale. Resultado `[[1]]`.

## 6. Complejidad

- **Tiempo**: O(n²). Cada celda se escribe una vez.
- **Espacio**: O(1) extra. La matriz de salida ocupa O(n²).
