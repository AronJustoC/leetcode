# 1.6.27. Best Time to Buy and Sell Stock II

> `solution.ts` es un stub (`Not implemented`). El código de referencia está en este archivo; el stub no se modificó.

## 1. Planteamiento y premisa

Dado `prices` (precio de la acción por día), obtén la ganancia máxima. Se pueden hacer transacciones ilimitadas, pero sólo se puede mantener una acción a la vez (comprar y vender el mismo día está permitido).

Restricciones: `1 <= n <= 3 * 10^4`, `0 <= prices[i] <= 10^4`.

## 2. Enfoque

Como no hay límite de transacciones, cada subida entre días consecutivos se puede capturar por separado: comprar al inicio de la subida y vender al final. Sumar todas las subidas diarias da el mismo resultado que cualquier combinación óptima de compras y ventas, porque `p[k] - p[i]` equivale a la suma de `p[j+1] - p[j]` en los tramos crecientes.

Es un greedy: no hace falta saber dónde empieza o termina cada tramo.

## 3. Código de referencia

```ts
export function maxProfit(prices: number[]): number {
  let profit = 0;
  for (let i = 1; i < prices.length; i++) {
    if (prices[i] > prices[i - 1]) {
      profit += prices[i] - prices[i - 1];
    }
  }
  return profit;
}
```

## 4. Explicación línea por línea

1. **L1**: firma; recibe los precios y devuelve la ganancia máxima.
2. **L2**: acumulador de ganancias, empieza en 0.
3. **L3**: recorre desde el día 1, comparando cada día con el anterior.
4. **L4**: sólo se actúa si el precio sube respecto al día previo.
5. **L5**: captura la subida de un día (comprar ayer, vender hoy).
6. **L9**: devuelve la suma de todas las subidas (0 si los precios sólo bajan).

## 5. Paso a paso

Entrada: `prices = [7,1,5,3,6,4]`, resultado esperado `7`.

| i | prices[i-1] → prices[i] | ¿Sube? | Ganancia sumada | profit |
|---|---|---|---|---|
| 0 | - | - | - | 0 |
| 1 | 7 → 1 | no | 0 | 0 |
| 2 | 1 → 5 | sí | +4 | 4 |
| 3 | 5 → 3 | no | 0 | 4 |
| 4 | 3 → 6 | sí | +3 | 7 |
| 5 | 6 → 4 | no | 0 | 7 |

Resultado: `7`.

## 6. Complejidad

- Tiempo: O(n), una pasada.
- Espacio: O(1).
