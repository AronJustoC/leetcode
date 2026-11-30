# 1.9.8. Excel Sheet Column Title

## 1. Planteamiento y premisa

LeetCode #168. Dado un entero `columnNumber`, devuelve el título de columna de Excel que le corresponde. Es la operación inversa de Excel Sheet Column Number.

Restricciones: `1 <= columnNumber <= 2^31 - 1`.

Ejemplos: `1 -> "A"`, `28 -> "AB"`, `701 -> "ZY"`.

## 2. Enfoque

Es base 26 pero **sin cero** (`A=1 … Z=26`). Por eso no basta con `n % 26` y `n / 26`: si el resto es 0, el dígito correspondiente es `Z`, no `A`, y el cociente queda un paso corto.

Truco: restar 1 antes de cada paso. Así cada dígito queda en `[0, 25]` (`A=0 … Z=25`), que es base 26 estándar. Luego:
1. `n -= 1`.
2. `letra = 'A' + (n % 26)`; se antepone al título.
3. `n = floor(n / 26)`.

Se repite mientras `n > 0`. Como se construye desde el dígito menos significativo, cada letra nueva va al principio del string.

Por qué funciona: tras `n -= 1`, `n` es un número en base 26 con dígitos `0-25`, y el algoritmo estándar de conversión de base lo descompone. Restar 1 es lo que compensa la falta del cero.

## 3. Código de referencia

`solution.ts` es un stub (`throw new Error('Not implemented')`), así que no se modificó; esta es la referencia.

```ts
export function convertToTitle(columnNumber: number): string {
  let n = columnNumber;
  let title = '';
  while (n > 0) {
    n -= 1;
    const remainder = n % 26;
    title = String.fromCharCode(65 + remainder) + title;
    n = Math.floor(n / 26);
  }
  return title;
}
```

## 4. Explicación línea por línea

1. **L1**: firma; recibe el número de columna y devuelve el título.
2. **L2**: `n` es una copia de trabajo de `columnNumber`.
3. **L3**: `title` acumula el resultado, empieza vacío.
4. **L4**: mientras queden dígitos (`n > 0`).
5. **L5**: `n -= 1` lleva el valor a base 26 con dígitos `0-25`, compensando la ausencia de cero.
6. **L6**: `remainder = n % 26` es el dígito menos significativo, en `[0, 25]`.
7. **L7**: `65` es el código ASCII de `'A'`, así que `65 + remainder` da la letra. Se antepone porque se construye de derecha a izquierda.
8. **L8**: `floor(n / 26)` elimina ese dígito y pasa al siguiente.
9. **L9**: cierre del bucle.
10. **L10**: devuelve el título.
11. **L11**: cierre de la función.

## 5. Paso a paso: `columnNumber = 701`

| Iteración | `n` al entrar | `n -= 1` (L5) | `remainder` (L6) | Letra (L7) | `title` | `n` tras L8 |
|---|---|---|---|---|---|---|
| 1 | 701 | 700 | 700 % 26 = 24 | `Y` | `"Y"` | 26 |
| 2 | 26 | 25 | 25 % 26 = 25 | `Z` | `"ZY"` | 0 |

Fin (`n = 0`). Resultado: `"ZY"`.

Comprobación de `28`: iteración 1: `n = 27`, `27 % 26 = 1` -> `B`, `n = 1`; iteración 2: `n = 0`, `0 % 26 = 0` -> `A`, `n = 0`. Resultado `"AB"`.

## 6. Complejidad

- Tiempo: O(log26 n), una iteración por dígito del título (máximo 7 para `2^31 - 1`).
- Espacio: O(log n) para el string de salida.
