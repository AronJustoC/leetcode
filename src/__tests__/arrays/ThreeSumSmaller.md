# 3Sum Smaller (259)

## 1. Planteamiento y premisa

Dado `nums` de longitud `n` y `target`, contar las tripletas de índices `i < j < k` tales que `nums[i] + nums[j] + nums[k] < target`.

Restricciones: `0 <= n <= 3500`, valores y `target` en `[-100, 100]`. Follow-up: O(n²).

## 2. Enfoque

Ordenar y fijar `i`. Para el resto, usar dos punteros `j` (inicio, `i+1`) y `k` (final).

- Si `suma < target`: al estar ordenado, cambiar `k` por cualquier índice entre `j+1` y `k-1` da un valor menor o igual, así que también cumple. Toda esa franja forma tripletas válidas con `i` y `j`. Se suman `k - j` tripletas y se avanza `j`.
- Si `suma >= target`: `nums[k]` es demasiado grande para cualquier `j` del rango; se retrocede `k`.

El conteo de tripletas por índice no cambia al ordenar: ordenar solo reordena posiciones, y cada tripleta de índices corresponde a una tripleta de valores con la misma suma.

## 3. Código de referencia

```ts
export function threeSumSmaller(nums: number[], target: number): number {
  const sorted = [...nums].sort((a, b) => a - b);
  const n = sorted.length;
  let count = 0;
  for (let i = 0; i < n - 2; i++) {
    let j = i + 1;
    let k = n - 1;
    while (j < k) {
      const sum = sorted[i] + sorted[j] + sorted[k];
      if (sum < target) {
        count += k - j;
        j++;
      } else {
        k--;
      }
    }
  }
  return count;
}
```

## 4. Explicación línea por línea

1. Línea 1: firma; devuelve el número de tripletas.
2. Línea 2: copia ordenada de `nums`; el spread evita mutar la entrada.
3. Línea 3: longitud del array.
4. Línea 4: acumulador de tripletas válidas.
5. Línea 5: fija el primer índice `i`; `n - 2` porque se necesitan dos elementos más por delante.
6. Línea 6: segundo índice, justo después de `i`.
7. Línea 7: tercer índice, empezando por el final.
8. Línea 8: mientras `j` y `k` no se crucen.
9. Línea 9: suma de la tripleta actual.
10. Línea 10: la suma es válida para `k` fijo y todo `j'` entre `j` y `k-1`, así que cuentan `k - j` tripletas.
11. Línea 11: suma de `count` con `k - j`.
12. Línea 12: avanza `j` para probar el siguiente segundo elemento.
13. Línea 13: suma demasiado grande (o igual): descarta el `k` actual.
14. Línea 14: retrocede `k`.
15. Líneas 15 y 16: cierres del `else` y del `while`.
16. Línea 17: cierre del `for`.
17. Línea 18: devuelve el total.

## 5. Paso a paso

Entrada: `nums = [-2, 0, 1, 3]`, `target = 2`. Ya ordenado, `n = 4`.

| i | j | k | suma | acción | count |
|---|---|---|---|---|---|
| 0 | 1 | 3 | -2+0+3 = 1 < 2 | count += 3-1 = 2, j++ | 2 |
| 0 | 2 | 3 | -2+1+3 = 2 (no < 2) | k-- | 2 |
| 0 | 2 | 2 | j = k, fin del while | | 2 |
| 1 | 2 | 3 | 0+1+3 = 4 (no < 2) | k-- | 2 |
| fin | | | `i` llega a `n-2 = 2` | | **2** |

Tripletas válidas: `[-2,0,1]` y `[-2,0,3]`.

## 6. Complejidad

- Tiempo: O(n²). El sort es O(n log n) y el doble bucle O(n²) domina.
- Espacio: O(n) por la copia ordenada. Con `nums.sort(...)` in-place sería O(1) extra, a costa de mutar la entrada.
