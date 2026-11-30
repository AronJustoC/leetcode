# 1.9.13. Divide Two Integers (LeetCode #29)

> `solution.ts` es un stub (`Not implemented`). No se modificó; el código de referencia está en la sección 3.

## 1. Planteamiento y premisa

Dividir `dividend` entre `divisor` truncando hacia cero, sin usar `*`, `/` ni `%`.

Restricciones: valores en int32, `divisor ≠ 0`. El resultado se satura al rango int32; el único caso que se sale es `-2³¹ / -1 = 2³¹`, que debe devolverse como `2³¹ − 1`.

## 2. Enfoque

Restar el divisor repetidamente sería O(cociente), demasiado lento para cocientes grandes. Se usa doblado: se duplica el divisor (`temp + temp`) mientras siga cabiendo en lo que queda, y se resta el mayor múltiplo de 2ᵏ·divisor que quepa. Cada ronda resta una potencia de dos del cociente, por lo que el cociente se construye en binario.

Signos: se trabaja con valores absolutos y se aplica el signo al final.

## 3. Código de referencia

```ts
export function divide(dividend: number, divisor: number): number {
  if (dividend === -2147483648 && divisor === -1) return 2147483647;
  const negative = (dividend < 0) !== (divisor < 0);
  let a = Math.abs(dividend);
  const b = Math.abs(divisor);
  let quotient = 0;
  while (a >= b) {
    let temp = b;
    let multiple = 1;
    while (a >= temp + temp) {
      temp += temp;
      multiple += multiple;
    }
    a -= temp;
    quotient += multiple;
  }
  return negative ? 0 - quotient : quotient;
}
```

## 4. Explicación línea por línea

1. **Línea 1:** firma. Recibe `dividend` y `divisor`.
2. **Línea 2:** único desbordamiento: `-2³¹ / -1 = 2³¹`, que no cabe en int32. Se satura a `2³¹ − 1`.
3. **Línea 3:** el cociente es negativo si los signos de los operandos difieren.
4. **Línea 4:** trabaja con el valor absoluto del dividendo.
5. **Línea 5:** valor absoluto del divisor.
6. **Línea 6:** acumulador del cociente.
7. **Línea 7:** mientras el dividendo restante sea al menos el divisor.
8. **Línea 8:** `temp` empieza en `b` y representa `b·2ᵏ`.
9. **Línea 9:** `multiple` es el factor `2ᵏ` correspondiente a `temp`.
10. **Línea 10:** mientras `temp` duplicado siga cabiendo en `a`.
11. **Línea 11:** duplica `temp`.
12. **Línea 12:** duplica `multiple` en paralelo.
13. **Línea 13:** cierra el bucle de doblado.
14. **Línea 14:** resta el mayor `b·2ᵏ` que cabe.
15. **Línea 15:** suma `2ᵏ` al cociente.
16. **Línea 16:** cierra el bucle externo.
17. **Línea 17:** aplica el signo. Se usa `0 - quotient` en lugar de `-quotient` para no devolver `-0` cuando el cociente es 0 (por ejemplo, `1 / -3`), porque `Object.is(-0, 0)` es `false` en tests.
18. **Línea 18:** cierra la función.

## 5. Paso a paso con `dividend = 10`, `divisor = 3`

Estado inicial: `a = 10`, `b = 3`, `quotient = 0`.

| Ronda | Bucle de doblado | `a` antes → después | `quotient` |
|---|---|---|---|
| 1 | `temp = 3`, `multiple = 1`; `10 ≥ 6` → `temp = 6`, `multiple = 2`; `10 ≥ 12` no | `10 → 4` (resta 6) | `2` |
| 2 | `temp = 3`, `multiple = 1`; `4 ≥ 6` no | `4 → 1` (resta 3) | `3` |
| — | `1 < 3`, sale | — | `3` |

Resultado: `3`. Como los signos son iguales, no se cambia.

## 6. Complejidad

- **Tiempo:** O(log² n). El bucle externo corre O(log n) veces, porque cada ronda deja `a < temp` y reduce `a` a la mitad como mínimo. El bucle de doblado corre O(log n) veces por ronda.
- **Espacio:** O(1).
