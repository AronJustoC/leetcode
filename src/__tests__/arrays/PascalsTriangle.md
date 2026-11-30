# 1.6.29. Pascal's Triangle

> `solution.ts` es un stub (`Not implemented`). El código de referencia está en este archivo; el stub no se modificó.

## 1. Planteamiento y premisa

Dado `numRows`, devuelve las primeras `numRows` filas del triángulo de Pascal. Cada número es la suma de los dos situados encima de él; los bordes son 1.

Restricciones: `1 <= numRows <= 30`.

## 2. Enfoque

Construir fila a fila. La fila `i` tiene `i + 1` elementos: los extremos son 1 y cada interior es `previa[j-1] + previa[j]`. Como la salida ya ocupa O(n²), no hay memoria extra que optimizar.

## 3. Código de referencia

```ts
export function generate(numRows: number): number[][] {
  const rows: number[][] = [];
  for (let i = 0; i < numRows; i++) {
    const row: number[] = new Array(i + 1).fill(1);
    for (let j = 1; j < i; j++) {
      row[j] = rows[i - 1][j - 1] + rows[i - 1][j];
    }
    rows.push(row);
  }
  return rows;
}
```

## 4. Explicación línea por línea

1. **L1**: firma; recibe `numRows` y devuelve una matriz de filas.
2. **L2**: lista de filas construidas hasta ahora.
3. **L3**: itera sobre cada fila `i` (0-indexada).
4. **L4**: crea la fila con `i + 1` unos (bordes ya listos en 1).
5. **L5**: recorre los interiores, desde `j = 1` hasta `i - 1`.
6. **L6**: el interior es la suma de los dos valores de la fila anterior encima de él.
7. **L9**: agrega la fila terminada.
8. **L10**: devuelve todas las filas.

## 5. Paso a paso

Entrada: `numRows = 5`, resultado esperado `[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]`.

| i | row inicial | interiores calculados | row final | rows (acumulado) |
|---|---|---|---|---|
| 0 | [1] | ninguno | [1] | [[1]] |
| 1 | [1,1] | ninguno | [1,1] | [[1],[1,1]] |
| 2 | [1,1,1] | row[1] = 1+1 = 2 | [1,2,1] | + [1,2,1] |
| 3 | [1,1,1,1] | row[1] = 1+2 = 3; row[2] = 2+1 = 3 | [1,3,3,1] | + [1,3,3,1] |
| 4 | [1,1,1,1,1] | row[1] = 1+3 = 4; row[2] = 3+3 = 6; row[3] = 3+1 = 4 | [1,4,6,4,1] | + [1,4,6,4,1] |

Resultado: las 5 filas esperadas.

## 6. Complejidad

- Tiempo: O(n²). Se generan ~n²/2 elementos.
- Espacio: O(n²) para la salida (no hay estructura auxiliar).
