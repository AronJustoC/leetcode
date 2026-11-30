# 1.10.5. Spiral Matrix: explicación

Fuente: `/run/media/aron/32E46D85E46D4C63/leetcode/ejercicios/1.10-matrix/1.10.5-spiral-matrix/` (LeetCode #54, Medium).

## 1. Planteamiento y premisa

- Dada una matriz `m x n`, devolver todos sus elementos en orden espiral (derecha, abajo, izquierda, arriba, y repetir hacia dentro).
- Restricciones: `1 <= m, n <= 10`, valores en `[-100, 100]`.

## 2. Enfoque

Mantener cuatro límites: `top`, `bottom`, `left`, `right`. Recorrer cada lado del anillo exterior y luego contraer el límite correspondiente. Repetir mientras el rango siga válido.

Hay que comprobar `top <= bottom` antes del lado inferior y `left <= right` antes del lado izquierdo. Sin esas comprobaciones, una matriz de una sola fila o columna duplicaría elementos.

## 3. Código de referencia

```ts
export function spiralOrder(matrix: number[][]): number[] {
  const result: number[] = [];
  let top = 0, bottom = matrix.length - 1, left = 0, right = matrix[0].length - 1;
  while (top <= bottom && left <= right) {
    for (let j = left; j <= right; j++) result.push(matrix[top][j]);
    top++;
    for (let i = top; i <= bottom; i++) result.push(matrix[i][right]);
    right--;
    if (top <= bottom) {
      for (let j = right; j >= left; j--) result.push(matrix[bottom][j]);
      bottom--;
    }
    if (left <= right) {
      for (let i = bottom; i >= top; i--) result.push(matrix[i][left]);
      left++;
    }
  }
  return result;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma; devuelve el arreglo plano en orden espiral.
2. **Línea 2**: `result` acumula los valores.
3. **Línea 3**: inicializa los cuatro límites con los bordes de la matriz.
4. **Línea 4**: continúa mientras el rango no esté vacío en ambas direcciones.
5. **Línea 5**: lado superior, de izquierda a derecha (`top` fijo).
6. **Línea 6**: la fila superior ya se recorrió; se baja el límite.
7. **Línea 7**: lado derecho, de arriba hacia abajo (`right` fijo), desde la nueva `top`.
8. **Línea 8**: la columna derecha ya se recorrió; se mueve el límite hacia dentro.
9. **Línea 9**: solo si queda al menos una fila, evita duplicar la fila superior.
10. **Línea 10**: lado inferior, de derecha a izquierda (`bottom` fijo).
11. **Línea 11**: la fila inferior ya se recorrió; se sube el límite.
12. **Línea 12**: cierra la comprobación.
13. **Línea 13**: solo si queda al menos una columna, evita duplicar la columna derecha.
14. **Línea 14**: lado izquierdo, de abajo hacia arriba (`left` fijo), hasta `top`.
15. **Línea 15**: la columna izquierda ya se recorrió; se mueve el límite hacia dentro.
16. **Línea 16**: cierra la comprobación.
17. **Línea 17**: cierra el bucle; se reajusta el anillo.
18. **Línea 18**: devuelve el resultado.

## 5. Paso a paso con ejemplo

Entrada: `[[1,2,3,4],[5,6,7,8],[9,10,11,12]]`

Límites iniciales: `top=0, bottom=2, left=0, right=3`.

1. **Anillo 1, lado superior** (línea 5): `1,2,3,4`. `top` pasa a 1.
2. **Lado derecho** (línea 7): filas 1-2 de columna 3 → `8,12`. `right` pasa a 2.
3. **Lado inferior** (líneas 9-11): fila 2, columnas 2→0 → `11,10,9`. `bottom` pasa a 1.
4. **Lado izquierdo** (líneas 13-15): columna 0, filas 1→1 → `5`. `left` pasa a 1.

Resultado parcial: `[1,2,3,4,8,12,11,10,9,5]`. Límites: `top=1, bottom=1, left=1, right=2`.

5. **Anillo 2, lado superior**: fila 1, columnas 1→2 → `6,7`. `top` pasa a 2.
6. **Lado derecho**: filas 2→1 no hay iteraciones. `right` pasa a 1.
7. **Lado inferior**: `top(2) <= bottom(1)` es falso, se omite.
8. **Lado izquierdo**: `left(1) <= right(1)` es verdadero, pero el rango de filas `bottom(1)..top(2)` no tiene iteraciones. `left` pasa a 2.
9. El bucle termina porque `top(2) > bottom(1)`.

Resultado: `[1,2,3,4,8,12,11,10,9,5,6,7]`, igual al esperado.

## 6. Complejidad

- **Tiempo**: O(m·n). Cada celda se visita una vez.
- **Espacio**: O(1) extra. Sin contar el arreglo de salida (O(m·n)).
