# 1.9.1. Reverse Integer

## 1. Planteamiento y premisa

LeetCode #7. Dado un entero con signo de 32 bits `x`, devuelve `x` con sus dígitos invertidos. Si el resultado sale de `[-2^31, 2^31 - 1]`, devuelve `0`.

Restricciones: `-2^31 <= x <= 2^31 - 1`. El enunciado supone que no se pueden almacenar enteros de 64 bits, así que el desbordamiento no puede comprobarse después de una operación que ya lo haya desbordado.

Ejemplos: `123 -> 321`, `-123 -> -321`, `120 -> 21`.

## 2. Enfoque

Extraer el último dígito con `% 10`, quitarlo con `/ 10` y añadirlo al resultado con `res * 10 + dígito`. Se trabaja con el valor absoluto y el signo se aplica al final.

Por qué funciona: cada iteración toma el dígito menos significativo restante y lo coloca como el siguiente dígito más significativo del resultado, que es exactamente la inversión decimal.

En JavaScript todos los números son `double` y son exactos hasta `2^53`. El resultado antes de comprobar el rango tiene como máximo unos 10 dígitos (~10^10), así que cabe sin pérdida. Se comprueba el rango al final. En un lenguaje sin enteros de 64 bits habría que comprobar antes de multiplicar (`res > INT_MAX / 10`).

## 3. Código de referencia

`solution.ts` es un stub (`throw new Error('Not implemented')`), así que no se modificó; esta es la referencia.

```ts
export function reverse(x: number): number {
  const LIMIT = 2 ** 31;
  const sign = x < 0 ? -1 : 1;
  let abs = Math.abs(x);
  let res = 0;
  while (abs > 0) {
    res = res * 10 + (abs % 10);
    abs = Math.floor(abs / 10);
  }
  res = (sign * res) || 0;
  return res >= -LIMIT && res < LIMIT ? res : 0;
}
```

## 4. Explicación línea por línea

1. **L1**: firma; recibe `x` y devuelve `number`.
2. **L2**: `LIMIT = 2^31 = 2147483648`, la frontera del rango de 32 bits con signo.
3. **L3**: `sign` guarda el signo de `x` (`-1` si es negativo, `1` si no).
4. **L4**: `abs` es `|x|`; trabajar con positivos evita que `%` devuelva negativos.
5. **L5**: `res` acumula el resultado invertido, empieza en `0`.
6. **L6**: el bucle corre mientras queden dígitos en `abs`; el número de iteraciones es el número de dígitos.
7. **L7**: `abs % 10` obtiene el dígito menos significativo y `res * 10` lo desplaza a la izquierda para hacer sitio.
8. **L8**: `Math.floor(abs / 10)` elimina ese dígito de `abs`.
9. **L9**: cierre del bucle.
10. **L10**: aplica el signo. `|| 0` convierte `-0` en `0` (que resultaría de `-1 * 0`), porque `-0` es falsy.
11. **L11**: si el resultado está en `[-2^31, 2^31 - 1]` se devuelve; si no, `0`.
12. **L12**: cierre de la función.

## 5. Paso a paso: `x = -123`

`abs = 123`, `res = 0`, `sign = -1`.

| Iteración | Dígito (`abs % 10`) | `res` | `abs` |
|---|---|---|---|
| inicio | - | 0 | 123 |
| 1 | 3 | 3 | 12 |
| 2 | 2 | 32 | 1 |
| 3 | 1 | 321 | 0 |

Fin del bucle (`abs = 0`). L10: `res = -321`. L11: `-321` está en rango, se devuelve `-321`.

Caso de desbordamiento: `x = 1534236469` -> invertido `9646324351` > `2^31 - 1`; L11 devuelve `0`.

## 6. Complejidad

- Tiempo: O(log10 |x|), una iteración por dígito (máximo 10).
- Espacio: O(1).
