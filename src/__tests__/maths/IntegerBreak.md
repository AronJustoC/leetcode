# 1.9.18. Integer Break (LeetCode #343)

> `solution.ts` es un stub (`Not implemented`). No se modificó; el código de referencia está en la sección 3.

## 1. Planteamiento y premisa

Dado `n` (2 ≤ n ≤ 58), particiónalo en al menos 2 enteros positivos y devuelve el producto máximo de esas partes.

## 2. Enfoque

Greedy. Las partes óptimas son casi todas 3:

- Partes de 1 no ayudan: `1 × x < x + 1`.
- Partes de 4 se pueden sustituir por `2 + 2` con el mismo producto (4 = 2 × 2), así que nunca hacen falta.
- Partes ≥ 5 se pueden dividir en 2 y 3 con producto mayor (`5 < 2 × 3`).

Por tanto: se restan 3 mientras `rest > 4`. Al final, `rest` está en `{2, 3, 4}` y se multiplica. Caso base: `n ≤ 3` devuelve `n − 1`, porque hay que partir al menos una vez (`2 → 1+1 = 1`, `3 → 1+2 = 2`).

## 3. Código de referencia

```ts
export function integerBreak(n: number): number {
  if (n <= 3) return n - 1;
  let product = 1;
  let rest = n;
  while (rest > 4) {
    product *= 3;
    rest -= 3;
  }
  return product * rest;
}
```

## 4. Explicación línea por línea

1. **Línea 1:** firma. Recibe `n` y devuelve el producto máximo.
2. **Línea 2:** para `n = 2` y `n = 3` la partición obligatoria da `n − 1` (`2 = 1+1`, `3 = 1+2`).
3. **Línea 3:** producto acumulado de las partes de 3.
4. **Línea 4:** lo que queda por repartir.
5. **Línea 5:** mientras quede más de 4, se saca una parte de 3.
6. **Línea 6:** multiplica el acumulado por una parte de 3.
7. **Línea 7:** descuenta esa parte.
8. **Línea 8:** cierra el bucle.
9. **Línea 9:** `rest` está en `{2, 3, 4}`; se multiplica por el acumulado. Para 4 da `2 × 2 = 4`, igual que usar 4 directamente.
10. **Línea 10:** cierra la función.

## 5. Paso a paso con `n = 10`

| Estado | `rest` | `product` | Acción |
|---|---|---|---|
| Inicio | 10 | 1 | `10 > 4` → sacar 3 |
| Tras 1 | 7 | 3 | `7 > 4` → sacar 3 |
| Tras 2 | 4 | 9 | `4 > 4` no → sale |
| Final | 4 | 9 | `9 × 4 = 36` |

Partición: `3 + 3 + 4` → `3 × 3 × 4 = 36`. Coincide con el ejemplo.

## 6. Complejidad

- **Tiempo:** O(n), porque el bucle corre ⌊(n − 4) / 3⌋ veces. Como `n ≤ 58`, es trivial. Existe una forma O(1) con `Math.pow` y casos según `n mod 3`, pero no compensa aquí.
- **Espacio:** O(1).
