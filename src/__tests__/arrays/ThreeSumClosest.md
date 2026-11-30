# 3Sum Closest (16)

## 1. Planteamiento y premisa

Dado `nums` de longitud `n >= 3` y `target`, encontrar tres elementos distintos (por índice) cuya suma sea la más cercana a `target`, y devolver esa suma.

Restricciones: `3 <= n <= 500`, valores en `[-1000, 1000]`, `target` en `[-10^4, 10^4]`. Existe exactamente una solución.

## 2. Enfoque

Ordenar, fijar `i` y recorrer el resto con dos punteros `j` y `k`, igual que en 3Sum.

En cada suma se compara su distancia a `target` con la mejor distancia encontrada hasta el momento, y se guarda la más cercana.

- Si la suma es exactamente `target`, no hay nada mejor: se devuelve.
- Si la suma es menor que `target`, hay que subirla: avanzar `j`.
- Si es mayor, bajarla: retroceder `k`.

Cada movimiento de puntero descarta solo combinaciones que ya no pueden acercarse más en esa dirección, así que el recorrido es exhaustivo en lo relevante.

## 3. Código de referencia

```ts
export function threeSumClosest(nums: number[], target: number): number {
  const sorted = [...nums].sort((a, b) => a - b);
  const n = sorted.length;
  let best = sorted[0] + sorted[1] + sorted[2];
  for (let i = 0; i < n - 2; i++) {
    let j = i + 1;
    let k = n - 1;
    while (j < k) {
      const sum = sorted[i] + sorted[j] + sorted[k];
      if (Math.abs(sum - target) < Math.abs(best - target)) best = sum;
      if (sum === target) return sum;
      if (sum < target) j++;
      else k--;
    }
  }
  return best;
}
```

## 4. Explicación línea por línea

1. Línea 1: firma; devuelve la suma más cercana.
2. Línea 2: copia ordenada de `nums` (no muta la entrada).
3. Línea 3: longitud del array.
4. Línea 4: inicializa `best` con las tres primeras posiciones ordenadas, una suma válida para empezar.
5. Línea 5: fija el primer elemento `i`.
6. Línea 6: segundo puntero, después de `i`.
7. Línea 7: tercer puntero, al final.
8. Línea 8: mientras no se crucen.
9. Línea 9: suma actual.
10. Línea 10: si la suma actual está más cerca de `target` que `best`, la reemplaza.
11. Línea 11: distancia cero; no hay mejor respuesta posible, se devuelve de inmediato.
12. Línea 12: la suma es menor que `target`, hay que subirla: avanzar `j`.
13. Línea 13: la suma es mayor; bajarla: retroceder `k`.
14. Línea 14: cierre del `while`.
15. Línea 15: cierre del `for`.
16. Línea 16: devuelve la mejor suma encontrada.
17. Línea 17: cierre de la función.

## 5. Paso a paso

Entrada: `nums = [-1, 2, 1, -4]`, `target = 1`. Ordenado: `[-4, -1, 1, 2]`. `best` inicial = -4 + -1 + 1 = -4.

| i | j | k | suma | |suma-1| vs |best-1| | best |
|---|---|---|---|---|---|
| 0 | 1 | 3 | -4-1+2 = -3 | 4 < 5 | -3 |
| 0 | 2 | 3 | -4+1+2 = -1 | 2 < 4 | -1 |
| 1 | 2 | 3 | -1+1+2 = 2 | 1 < 2 | 2 |

Al terminar, la suma 2 no es 1 y `i` llega al límite. Devuelve `best = 2`. Correcto: `-1 + 2 + 1 = 2`.

## 6. Complejidad

- Tiempo: O(n²). Sort O(n log n) más O(n²) de los dos punteros.
- Espacio: O(n) por la copia ordenada; O(1) extra si se ordena in-place.
