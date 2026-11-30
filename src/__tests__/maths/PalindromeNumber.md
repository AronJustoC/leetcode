# 1.9.2. Palindrome Number

## 1. Planteamiento y premisa

LeetCode #9. Dado un entero `x`, devuelve `true` si se lee igual de izquierda a derecha que de derecha a izquierda, y `false` si no.

Restricciones: `-2^31 <= x <= 2^31 - 1`. Follow-up: resolverlo sin convertir el entero a string.

Ejemplos: `121 -> true`, `-121 -> false` (el signo cuenta como carácter, `121-` no es igual a `-121`), `10 -> false` (lee `01`).

## 2. Enfoque

Invertir solo la mitad derecha del número y comparar con la mitad izquierda. Así no hay que invertir el número completo, así que no hay riesgo de desbordamiento.

Reglas previas:
- Negativos: siempre `false`.
- Múltiplos de 10 distintos de 0: `false`, porque el último dígito es `0` y el primero no puede ser `0`.

Por qué funciona: al ir construyendo `reversedHalf` a partir del final y reducir `n` desde el principio, el bucle para cuando ambas mitades se encuentran. Si el número tiene longitud par, las mitades son iguales; si es impar, `reversedHalf` tiene un dígito de más en el medio, que se descarta dividiendo entre 10.

## 3. Código de referencia

`solution.ts` es un stub (`throw new Error('Not implemented')`), así que no se modificó; esta es la referencia.

```ts
export function isPalindrome(x: number): boolean {
  if (x < 0 || (x % 10 === 0 && x !== 0)) return false;
  let n = x;
  let reversedHalf = 0;
  while (n > reversedHalf) {
    reversedHalf = reversedHalf * 10 + (n % 10);
    n = Math.floor(n / 10);
  }
  return n === reversedHalf || n === Math.floor(reversedHalf / 10);
}
```

## 4. Explicación línea por línea

1. **L1**: firma de la función.
2. **L2**: descarta negativos y los múltiplos de 10 (salvo `0`). `x !== 0` es necesario porque `0 % 10 === 0` y `0` sí es palíndromo.
3. **L3**: copia `x` en `n` para poder modificarlo sin tocar el parámetro.
4. **L4**: `reversedHalf` acumula los dígitos de la mitad derecha, invertidos.
5. **L5**: el bucle sigue mientras `n` (mitad izquierda) sea mayor que `reversedHalf` (mitad derecha). Cuando se igualan o se cruzan, para.
6. **L6**: toma el último dígito de `n` (`n % 10`) y lo añade a `reversedHalf`.
7. **L7**: quita ese último dígito de `n`.
8. **L8**: cierre del bucle.
9. **L9**: si `n === reversedHalf`, la longitud es par y las mitades coinciden. Si `n === floor(reversedHalf / 10)`, la longitud es impar y el dígito central (último de `reversedHalf`) se descarta.
10. **L10**: cierre de la función.

## 5. Paso a paso: `x = 1221`

| Paso | `n` | `reversedHalf` | Condición L5 |
|---|---|---|---|
| inicio | 1221 | 0 | `1221 > 0` sí |
| 1 | 122 | 1 | `122 > 1` sí |
| 2 | 12 | 12 | `12 > 12` no, sale |

L9: `n = 12`, `reversedHalf = 12`, `n === reversedHalf` -> `true`.

Caso impar, `x = 12321`:

| Paso | `n` | `reversedHalf` |
|---|---|---|
| inicio | 12321 | 0 |
| 1 | 1232 | 1 |
| 2 | 123 | 12 |
| 3 | 12 | 123 |

Sale porque `12 > 123` es falso. L9: `n = 12`, `floor(123 / 10) = 12`, así que `true`.

## 6. Complejidad

- Tiempo: O(log10 x), la mitad de los dígitos.
- Espacio: O(1).
