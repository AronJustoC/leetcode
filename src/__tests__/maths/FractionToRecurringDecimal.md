# 1.9.6. Fraction to Recurring Decimal

## 1. Planteamiento y premisa

LeetCode #166. Dados `numerator` y `denominator`, devuelve la fracción como string. Si la parte decimal es periódica, encierra el periodo entre paréntesis. Si hay varias respuestas válidas, vale cualquiera.

Restricciones: `-2^31 <= numerator, denominator <= 2^31 - 1`, `denominator != 0`. El resultado tiene menos de 10^4 caracteres.

Ejemplos: `1/2 -> "0.5"`, `2/1 -> "2"`, `4/333 -> "0.(012)"`.

## 2. Enfoque

Simular la división larga:
1. Parte entera: `floor(|num| / |den|)`.
2. Resto `rem`. Si es 0, la división terminó.
3. Mientras `rem != 0`: `rem * 10`, siguiente dígito = `floor(rem / den)`, nuevo `rem = rem % den`.

Los restos posibles están en `[0, den)`. Si un resto se repite, a partir de ahí la secuencia de dígitos se repite para siempre. Un `Map` guarda, para cada resto, la posición en el string donde se produjo el dígito asociado; al repetirse, el periodo empieza en esa posición.

Signo: negativo si exactamente uno de los dos es negativo. Se trabaja con valores absolutos.

Por qué funciona: el dígito n+1 depende solo del resto n. Si el resto se repite, todo lo que venga después también se repite.

## 3. Código de referencia

`solution.ts` es un stub (`throw new Error('Not implemented')`), así que no se modificó; esta es la referencia.

```ts
export function fractionToDecimal(numerator: number, denominator: number): string {
  if (numerator === 0) return '0';
  const negative = (numerator < 0) !== (denominator < 0);
  const num = Math.abs(numerator);
  const den = Math.abs(denominator);
  let out = negative ? '-' : '';
  out += Math.floor(num / den);
  let rem = num % den;
  if (rem === 0) return out;
  out += '.';
  const seen = new Map<number, number>();
  while (rem !== 0) {
    if (seen.has(rem)) {
      const at = seen.get(rem)!;
      return out.slice(0, at) + '(' + out.slice(at) + ')';
    }
    seen.set(rem, out.length);
    rem *= 10;
    out += Math.floor(rem / den);
    rem %= den;
  }
  return out;
}
```

## 4. Explicación línea por línea

1. **L1**: firma.
2. **L2**: `0` da `"0"` directamente; evita tratar el signo de cero.
3. **L3**: el resultado es negativo solo si los signos de `numerator` y `denominator` son distintos (`XOR`).
4. **L4**: `num = |numerator|`, valor absoluto (exacto en `double`, incluso para `-2^31`).
5. **L5**: `den = |denominator|`.
6. **L6**: `out` empieza con `-` si hace falta, y acumula el string final.
7. **L7**: añade la parte entera.
8. **L8**: `rem` es el resto de la división. Es el estado de la división larga.
9. **L9**: si no hay resto, la división es exacta y no hay parte decimal.
10. **L10**: añade el separador decimal.
11. **L11**: `seen` mapea resto -> posición en `out` donde se escribió su dígito.
12. **L12**: mientras haya resto, sigue dividiendo.
13. **L13**: si el resto ya apareció, hay ciclo.
14. **L14**: `at` es la posición donde empezó el ciclo.
15. **L15**: inserta `(` en `at` y `)` al final. `out.slice(0, at)` es lo no periódico; `out.slice(at)` es el periodo.
16. **L16**: cierre del bloque de ciclo.
17. **L17**: registra el resto actual y la posición donde se va a escribir su dígito (`out.length`).
18. **L18**: baja un orden de magnitud: el siguiente dígito es `floor(rem * 10 / den)`.
19. **L19**: añade ese dígito.
20. **L20**: el nuevo resto es lo que queda tras dividir.
21. **L21**: cierre del bucle.
22. **L22**: sin ciclo, la división terminó con resto 0.
23. **L23**: cierre de la función.

## 5. Paso a paso: `numerator = 4`, `denominator = 333`

Inicio: `num = 4`, `den = 333`, `out = "0"`, `rem = 4`, después L10 `out = "0."`.

| Iteración | `rem` al entrar | ¿Visto? | `seen` tras L17 | Dígito (L19) | `out` | `rem` tras L20 |
|---|---|---|---|---|---|---|
| 1 | 4 | no | `{4: 2}` | 0 | `"0.0"` | 40 |
| 2 | 40 | no | `{4: 2, 40: 3}` | 1 | `"0.01"` | 67 |
| 3 | 67 | no | `{4: 2, 40: 3, 67: 4}` | 2 | `"0.012"` | 4 |
| 4 | 4 | **sí**, en 2 | - | - | - | - |

Iteración 4: `at = 2`. L15: `out.slice(0, 2) = "0."`, `out.slice(2) = "012"`. Resultado: `"0.(012)"`.

Nota: en la iteración 1 el dígito es `0` porque `40 / 333 < 1`, por eso `4/333 = 0.012012...`.

## 6. Complejidad

- Tiempo: O(d), donde `d` es el denominador (en valor absoluto). Hay como mucho `d` restos distintos y cada iteración hace operaciones O(1).
- Espacio: O(d) por el `Map` de restos y el string de salida.
