# 1.6.30. Pascal's Triangle II

> `solution.ts` es un stub (`Not implemented`). El código de referencia está en este archivo; el stub no se modificó.

## 1. Planteamiento y premisa

Dado `rowIndex` (indexado desde 0), devuelve sólo esa fila del triángulo de Pascal. Follow-up: usar solo O(rowIndex) de espacio extra.

Restricciones: `0 <= rowIndex <= 33`.

## 2. Enfoque

Una sola fila, actualizada **de derecha a izquierda**. Cada celda nueva depende de la celda izquierda de la fila anterior. Si se recorriera de izquierda a derecha, `row[j-1]` ya estaría sobrescrito con su valor nuevo. Yendo de derecha a izquierda, `row[j-1]` todavía tiene el valor de la fila anterior.

Se empieza en la fila de unos y se pasa de la fila `i-1` a la `i` para `i = 2..rowIndex` (las filas 0 y 1 son todo unos).

## 3. Código de referencia

```ts
export function getRow(rowIndex: number): number[] {
  const row: number[] = new Array(rowIndex + 1).fill(1);
  for (let i = 2; i <= rowIndex; i++) {
    for (let j = i - 1; j >= 1; j--) {
      row[j] += row[j - 1];
    }
  }
  return row;
}
```

## 4. Explicación línea por línea

1. **L1**: firma; recibe `rowIndex` y devuelve la fila.
2. **L2**: crea la fila de `rowIndex + 1` unos (la fila de bordes).
3. **L3**: pasa de la fila `i - 1` a la fila `i`, desde `i = 2`.
4. **L4**: recorre los interiores de derecha a izquierda, de `i - 1` hasta 1.
5. **L5**: `row[j]` pasa a ser `previa[j-1] + previa[j]`, porque `row[j-1]` aún no se ha modificado en esta pasada.
6. **L8**: devuelve la fila final.

## 5. Paso a paso

Entrada: `rowIndex = 3`, resultado esperado `[1,3,3,1]`.

| Fila i | Estado inicial | Pasada (j de derecha a izquierda) | Estado final |
|---|---|---|---|
| (inicio) | [1,1,1,1] | - | [1,1,1,1] |
| i = 2 | [1,1,1,1] | j=1: row[1] = 1+1 = 2 | [1,2,1,1] |
| i = 3 | [1,2,1,1] | j=2: row[2] = 1+2 = 3; j=1: row[1] = 2+1 = 3 | [1,3,3,1] |

Resultado: `[1,3,3,1]`.

## 6. Complejidad

- Tiempo: O(k²), con k = `rowIndex`. Hay ~k²/2 actualizaciones.
- Espacio: O(k) extra, sólo la fila (la salida también tiene k+1 elementos).
