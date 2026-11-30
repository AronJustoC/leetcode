# 1.6.31. Summary Ranges

> `solution.ts` es un stub (`Not implemented`). El código de referencia está en este archivo; el stub no se modificó.

## 1. Planteamiento y premisa

Dado `nums`, ordenado ascendente y sin duplicados, devuelve la lista más pequeña de rangos que cubre exactamente sus elementos. Formato: `"a->b"` si `a != b`, `"a"` si `a == b`.

Restricciones: `0 <= nums.length <= 20`, `-2^31 <= nums[i] <= 2^31 - 1`, valores únicos y ascendentes.

## 2. Enfoque

Recorrer el arreglo buscando tramos consecutivos. Para cada tramo, guardar el inicio, avanzar mientras `nums[i+1] === nums[i] + 1` y, al romperse la secuencia, emitir el rango. Como el arreglo está ordenado y sin duplicados, basta comparar con el siguiente valor.

## 3. Código de referencia

```ts
export function summaryRanges(nums: number[]): string[] {
  const result: string[] = [];
  let i = 0;
  while (i < nums.length) {
    const start = nums[i];
    while (i + 1 < nums.length && nums[i + 1] === nums[i] + 1) {
      i++;
    }
    result.push(start === nums[i] ? `${start}` : `${start}->${nums[i]}`);
    i++;
  }
  return result;
}
```

## 4. Explicación línea por línea

1. **L1**: firma; recibe `nums` y devuelve la lista de rangos como strings.
2. **L2**: lista de salida.
3. **L3**: índice de lectura, aún en el primer elemento.
4. **L4**: mientras quede algún elemento sin cubrir.
5. **L5**: el inicio del tramo actual.
6. **L6**: avanza `i` mientras el siguiente valor sea exactamente uno mayor.
7. **L7**: mueve `i` al último elemento consecutivo del tramo.
8. **L9**: si inicio y fin coinciden, emite `"a"`; si no, `"a->b"`.
9. **L10**: pasa al elemento siguiente, que abre un tramo nuevo.
10. **L12**: devuelve los rangos. Con `nums = []`, el bucle externo no corre y devuelve `[]`.

## 5. Paso a paso

Entrada: `nums = [0,2,3,4,6,8,9]`, resultado esperado `["0","2->4","6","8->9"]`.

| Tramo | i al inicio | start | Avance interno | i al cerrar | Emitido | result |
|---|---|---|---|---|---|---|
| 1 | 0 | 0 | nums[1]=2 ≠ 1, no avanza | 0 | "0" | ["0"] |
| 2 | 1 | 2 | nums[2]=3, nums[3]=4, nums[4]=6 ≠ 5 | 3 | "2->4" | ["0","2->4"] |
| 3 | 4 | 6 | nums[5]=8 ≠ 7, no avanza | 4 | "6" | + "6" |
| 4 | 5 | 8 | nums[6]=9 | 6 | "8->9" | + "8->9" |

Tras el último tramo `i = 7 = nums.length`, el bucle termina.

## 6. Complejidad

- Tiempo: O(n), cada elemento se visita una vez en el bucle interno.
- Espacio: O(1) extra (sin contar la salida).
