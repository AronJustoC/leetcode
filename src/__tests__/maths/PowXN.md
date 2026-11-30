# 1.9.3. Pow(x, n)

## 1. Planteamiento y premisa

LeetCode #50. Implementa `pow(x, n)`, que calcula `x^n`.

Restricciones: `-100.0 < x < 100.0`, `-2^31 <= n <= 2^31 - 1` (entero), `x != 0` o `n > 0`, y `-10^4 <= x^n <= 10^4`.

Ejemplos: `2^10 = 1024`, `2.1^3 = 9.261`, `2^-2 = 0.25`.

La restricción importante es `n` puede valer `-2^31`. Hacer `-n` en un `int` de 32 bits desbordaría (`-(-2^31)` no cabe). En JS no hay ese problema, pero conviene tenerlo presente.

## 2. Enfoque

Exponenciación rápida (exponenciación binaria): se recorren los bits de `|n|` de derecha a izquierda. En cada paso:
- Si el bit actual es 1, se multiplica el resultado por la base actual.
- La base se eleva al cuadrado y el exponente se divide entre 2.

Si `n` es negativo, se calcula `x^|n|` y se devuelve `1 / resultado`.

Por qué funciona: `x^n` se descompone en potencias de `x` cuyos exponentes son las potencias de 2 que forman la representación binaria de `n`. Por ejemplo, `x^10 = x^2 * x^8` porque `10 = 1010_2`. Cada cuadrado de `base` vale `x^(2^k)`, así que solo hay que multiplicar las potencias cuyo bit está encendido. Esto baja de O(n) multiplicaciones a O(log n).

## 3. Código de referencia

`solution.ts` es un stub (`throw new Error('Not implemented')`), así que no se modificó; esta es la referencia.

```ts
export function myPow(x: number, n: number): number {
  let exp = Math.abs(n);
  let base = x;
  let result = 1;
  while (exp > 0) {
    if (exp % 2 === 1) result *= base;
    base *= base;
    exp = Math.floor(exp / 2);
  }
  return n < 0 ? 1 / result : result;
}
```

## 4. Explicación línea por línea

1. **L1**: firma; `x` es la base y `n` el exponente.
2. **L2**: `exp = |n|`. En JS se hace en `double`, así que `|-2^31| = 2^31` es exacto y no hay desbordamiento (en 32 bits sí habría que tratarlo aparte).
3. **L3**: `base` empieza en `x` y en cada iteración vale `x^(2^k)`.
4. **L4**: `result` acumula el producto de las potencias cuyo bit está encendido. Empieza en `1` (elemento neutro).
5. **L5**: el bucle recorre los bits de `exp` mientras quede alguno.
6. **L6**: si el bit menos significativo de `exp` es 1 (`exp` impar), multiplica `result` por la `base` actual.
7. **L7**: eleva la base al cuadrado; pasa de `x^(2^k)` a `x^(2^(k+1))`.
8. **L8**: `Math.floor(exp / 2)` desplaza el exponente un bit a la derecha, es decir, pasa al siguiente bit.
9. **L9**: cierre del bucle.
10. **L10**: si `n < 0`, `x^n = 1 / x^|n|`. Si no, se devuelve `result` tal cual.
11. **L11**: cierre de la función.

## 5. Paso a paso: `x = 2`, `n = 10`

`10` en binario es `1010`. `exp = 10`, `base = 2`, `result = 1`.

| Iteración | `exp` (bit L6) | ¿Multiplica? | `result` | `base` (tras L7) | `exp` (tras L8) |
|---|---|---|---|---|---|
| 1 | 10 (par, bit 0) | no | 1 | 4 | 5 |
| 2 | 5 (impar, bit 1) | sí, `1 * 4` | 4 | 16 | 2 |
| 3 | 2 (par, bit 0) | no | 4 | 256 | 1 |
| 4 | 1 (impar, bit 1) | sí, `4 * 256` | 1024 | 65536 | 0 |

Fin del bucle (`exp = 0`). L10: `n > 0`, se devuelve `1024`.

Caso negativo, `x = 2`, `n = -2`: iteración 1 `exp = 2` par, `base = 4`, `exp = 1`; iteración 2 `exp = 1` impar, `result = 4`, `base = 16`, `exp = 0`. L10: `n < 0`, devuelve `1 / 4 = 0.25`.

## 6. Complejidad

- Tiempo: O(log |n|), una iteración por bit de `n` (máximo 32).
- Espacio: O(1).
