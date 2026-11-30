# 1.10.1. Rotate Image: explicación

Fuente: `/run/media/aron/32E46D85E46D4C63/leetcode/ejercicios/1.10-matrix/1.10.1-rotate-image/` (LeetCode #48, Medium).

## 1. Planteamiento y premisa

- Se da una matriz `n x n` que representa una imagen. Hay que rotarla 90° en sentido horario.
- Debe ser **in-place**: modificar la matriz de entrada, sin reservar otra matriz 2D.
- Restricciones: `1 <= n <= 20`, valores en `[-1000, 1000]`.

## 2. Enfoque

Rotar 90° horario equivale a **transponer** la matriz (intercambiar `(i,j)` con `(j,i)`) y después **invertir cada fila**.

Por qué funciona: la transposición pasa la columna `j` a la fila `j`. Al invertir cada fila, el orden de columnas se vuelve de abajo hacia arriba, que es exactamente la rotación horaria.

Se trabaja solo con la mitad superior de la diagonal, así cada intercambio ocurre una sola vez.

## 3. Código de referencia

```ts
export function rotate(matrix: number[][]): void {
  const n = matrix.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
    }
  }
  for (const row of matrix) row.reverse();
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma; recibe la matriz y no devuelve nada (`void`) porque la modifica in-place.
2. **Línea 2**: `n` es la dimensión (la matriz es cuadrada).
3. **Línea 3**: recorre las filas `i`.
4. **Línea 4**: recorre solo `j > i`, es decir, la parte triangular superior sin diagonal.
5. **Línea 5**: intercambia `matrix[i][j]` con `matrix[j][i]` mediante desestructuración. Transpone.
6. **Línea 6**: cierra el bucle interno.
7. **Línea 7**: cierra el bucle externo. Al terminar, la matriz está transpuesta.
8. **Línea 8**: invierte cada fila con `reverse()`, que modifica el array en sitio. Completa la rotación.
9. **Línea 9**: cierra la función.

## 5. Paso a paso con ejemplo

Entrada: `[[1,2,3],[4,5,6],[7,8,9]]`

Estado inicial:
```
1 2 3
4 5 6
7 8 9
```

Transposición (líneas 3-7):
- `i=0, j=1`: intercambia `(0,1)` con `(1,0)` → `[1,4,3] [2,5,6] [7,8,9]`
- `i=0, j=2`: intercambia `(0,2)` con `(2,0)` → `[1,4,7] [2,5,6] [3,8,9]`
- `i=1, j=2`: intercambia `(1,2)` con `(2,1)` → `[1,4,7] [2,5,8] [3,6,9]`

Estado tras transponer:
```
1 4 7
2 5 8
3 6 9
```

Invertir filas (línea 8):
- fila 0: `[1,4,7]` → `[7,4,1]`
- fila 1: `[2,5,8]` → `[8,5,2]`
- fila 2: `[3,6,9]` → `[9,6,3]`

Resultado final: `[[7,4,1],[8,5,2],[9,6,3]]`, igual al esperado.

## 6. Complejidad

- **Tiempo**: O(n²). Transposición con n(n-1)/2 intercambios más n inversiones de longitud n.
- **Espacio**: O(1) extra. Solo variables de índice y el intercambio temporal.
