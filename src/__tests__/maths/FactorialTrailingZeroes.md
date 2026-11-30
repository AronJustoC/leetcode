# 1.9.9. Factorial Trailing Zeroes

## 1. Planteamiento y premisa

LeetCode #172. Dado `n`, devuelve el número de ceros finales de `n!`.

Restricciones: `0 <= n <= 10^4`. Follow-up: solución en tiempo logarítmico.

Ejemplos: `3! = 6 -> 0`, `5! = 120 -> 1`, `0! = 1 -> 0`.

## 2. Enfoque

Un cero final sale de un factor `10 = 2 * 5`. En `n!` siempre sobran factores 2 frente a factores 5, así que el número de ceros es igual al número de factores 5.

Para contar factores 5 de `n!` no hay que factorizar cada número:
- Múltiplos de 5 en `1..n`: `floor(n / 5)`, cada uno aporta al menos un 5.
- Múltiplos de 25 aportan un 5 extra: `floor(n / 25)`.
- Múltiplos de 125: `floor(n / 125)`, y así sucesivamente.

Total = `floor(n/5) + floor(n/25) + floor(n/125) + …`

Por qué funciona: un número `k` aporta `v5(k)` factores 5, y `v5(k)` es igual al número de potencias `5^j` que dividen a `k`. Sumando por potencias se cuenta cada factor 5 exactamente una vez.

## 3. Código de referencia

`solution.ts` es un stub (`throw new Error('Not implemented')`), así que no se modificó; esta es la referencia.

```ts
export function trailingZeroes(n: number): number {
  let count = 0;
  let divisor = 5;
  while (divisor <= n) {
    count += Math.floor(n / divisor);
    divisor *= 5;
  }
  return count;
}
```

## 4. Explicación línea por línea

1. **L1**: firma; recibe `n` y devuelve el número de ceros.
2. **L2**: `count` acumula el número de factores 5.
3. **L3**: `divisor` empieza en `5 = 5^1`.
4. **L4**: mientras la potencia de 5 no supere `n`, aún hay números en `1..n` que la contienen.
5. **L5**: `floor(n / divisor)` cuenta cuántos múltiplos de `divisor` hay en `1..n`. Cada uno aporta un factor 5 más.
6. **L6**: pasa a la siguiente potencia de 5 (`5`, `25`, `125`, …).
7. **L7**: cierre del bucle.
8. **L8**: devuelve el total de factores 5, que es el número de ceros finales.
9. **L9**: cierre de la función.

## 5. Paso a paso: `n = 100`

| Iteración | `divisor` | `floor(100 / divisor)` (L5) | `count` | `divisor` tras L6 |
|---|---|---|---|---|
| inicio | 5 | - | 0 | 5 |
| 1 | 5 | 20 | 20 | 25 |
| 2 | 25 | 4 | 24 | 125 |
| 3 | 125 | - (125 > 100, sale del bucle) | 24 | - |

Resultado: `24`, que coincide con el valor conocido para `100!`.

Verificación rápida con `n = 5`: iteración 1 suma `floor(5/5) = 1`, `divisor = 25 > 5`, sale. Resultado `1`.

## 6. Complejidad

- Tiempo: O(log5 n), una iteración por potencia de 5 menor o igual que `n`.
- Espacio: O(1).
