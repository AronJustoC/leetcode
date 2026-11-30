# BestTimeToBuyAndSellStock (1.6.10)

Fuente: LeetCode #121. `solution.ts` es un stub; el código de referencia está en este archivo y no se modificó.

## 1. Planteamiento y premisa

Se da `prices`, donde `prices[i]` es el precio de la acción el día `i`. Se puede comprar una vez y vender en un día posterior. Hay que devolver la ganancia máxima; si no hay ganancia posible, devolver 0.

Restricciones: `1 <= prices.length <= 10^5`, `0 <= prices[i] <= 10^4`.

## 2. Enfoque

Se recorre el arreglo en orden cronológico guardando dos cosas: el precio mínimo visto hasta hoy (el mejor día para comprar) y la mejor ganancia hasta ahora.

Para cada día, la mejor venta posible es hoy comprando al mínimo previo. Como la compra debe ser anterior a la venta, el mínimo solo se consulta de días anteriores. Si el precio de hoy es un nuevo mínimo, no hay ganancia que calcular con él, así que solo se actualiza el mínimo.

## 3. Código de referencia

```ts
export function maxProfit(prices: number[]): number {
  let minPrice = Infinity;
  let maxProfit = 0;
  for (const price of prices) {
    if (price < minPrice) {
      minPrice = price;
    } else if (price - minPrice > maxProfit) {
      maxProfit = price - minPrice;
    }
  }
  return maxProfit;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Recibe `prices` y devuelve la ganancia máxima como `number`.
2. **Línea 2**: `minPrice` empieza en `Infinity` para que el primer precio lo reemplace.
3. **Línea 3**: `maxProfit` empieza en 0, que es la ganancia de no operar.
4. **Línea 4**: recorre los precios en orden de días.
5. **Línea 5**: si el precio de hoy es menor que el mínimo previo, es un nuevo candidato a compra.
6. **Línea 6**: se guarda el nuevo mínimo. No se calcula ganancia: vender hoy después de comprar hoy da 0 y no se puede vender antes de comprar.
7. **Línea 7**: en otro caso, se calcula la ganancia de vender hoy comprando en el mínimo previo.
8. **Línea 8**: si esa ganancia supera el máximo, se actualiza.
9. **Línea 9**: cierra el `if`/`else if`.
10. **Línea 10**: cierra el `for`.
11. **Línea 11**: devuelve la mejor ganancia (0 si nunca hubo ganancia positiva).
12. **Línea 12**: cierra la función.

## 5. Paso a paso

Entrada: `prices = [7, 1, 5, 3, 6, 4]`. Resultado esperado: `5`.

Estado inicial: `minPrice = Infinity`, `maxProfit = 0`.

- Día 0, precio 7: 7 < Infinity, `minPrice = 7`. Estado: `min=7`, `max=0`.
- Día 1, precio 1: 1 < 7, `minPrice = 1`. Estado: `min=1`, `max=0`.
- Día 2, precio 5: 5 >= 1, ganancia = 5 - 1 = 4 > 0, `maxProfit = 4`. Estado: `min=1`, `max=4`.
- Día 3, precio 3: ganancia = 3 - 1 = 2, no supera 4. Estado: `min=1`, `max=4`.
- Día 4, precio 6: ganancia = 6 - 1 = 5 > 4, `maxProfit = 5`. Estado: `min=1`, `max=5`.
- Día 5, precio 4: ganancia = 4 - 1 = 3, no supera 5. Estado: `min=1`, `max=5`.

Resultado: `5`.

## 6. Complejidad

- Tiempo: O(n), una sola pasada.
- Espacio: O(1), solo dos variables.
