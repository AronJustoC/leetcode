# 1.5.2. Kth Largest Element in an Array (LeetCode #215)

`solution.ts` es un stub (`throw new Error('Not implemented')`). El código de referencia está abajo.

## 1. Planteamiento y premisa

Dado `nums` y `k`, devolver el k-ésimo mayor elemento en orden ordenado (los duplicados cuentan).

Restricciones relevantes:
- `1 <= k <= nums.length <= 10^5`.
- `-10^4 <= nums[i] <= 10^4`.
- El enunciado pide resolverlo sin ordenar todo el arreglo.

## 2. Enfoque

Mantener un **min-heap de tamaño `k`** con los `k` mayores vistos hasta ahora:
1. Insertar cada número.
2. Si el heap supera `k`, quitar el mínimo. Ese mínimo nunca puede estar entre los `k` mayores.
3. Al final, el tope (mínimo del heap) es el k-ésimo mayor.

Por qué funciona: el heap contiene exactamente los `k` mayores del prefijo leído. Su mínimo es el `k`-ésimo mayor de todo el arreglo. Solo se descarta lo que ya no puede alcanzar el top `k`.

Alternativa (no implementada aquí): quickselect, promedio O(n), peor caso O(n²).

## 3. Código de referencia

```ts
export function findKthLargest(nums: number[], k: number): number {
  const heap: number[] = [];

  const push = (x: number): void => {
    heap.push(x);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p] <= heap[i]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };

  const pop = (): void => {
    const last = heap.pop()!;
    if (heap.length === 0) return;
    heap[0] = last;
    let i = 0;
    for (;;) {
      const l = 2 * i + 1;
      const r = l + 1;
      let m = i;
      if (l < heap.length && heap[l] < heap[m]) m = l;
      if (r < heap.length && heap[r] < heap[m]) m = r;
      if (m === i) break;
      [heap[m], heap[i]] = [heap[i], heap[m]];
      i = m;
    }
  };

  for (const x of nums) {
    push(x);
    if (heap.length > k) pop();
  }
  return heap[0];
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Recibe `nums` y `k`, devuelve un número.
2. **Línea 2**: `heap` es el arreglo del min-heap. Solo guarda los `k` mayores.
3. **Líneas 4-13**: `push` agrega al final y hace *sift-up*. Intercambia con el padre mientras el padre sea mayor (líneas 8-12). Padre de `i`: `(i - 1) >> 1`.
4. **Líneas 15-30**: `pop` elimina la raíz, que es el mínimo.
   - Línea 16: quita el último elemento del arreglo.
   - Línea 17: si el heap quedó vacío, termina.
   - Línea 18: coloca ese último en la raíz.
   - Líneas 20-29: *sift-down*. Baja la raíz intercambiándola con el hijo menor hasta restaurar el orden.
5. **Línea 32**: recorre cada número del arreglo.
6. **Línea 33**: lo inserta en el heap.
7. **Línea 34**: si el heap tiene más de `k` elementos, elimina el mínimo. Así el heap nunca crece por encima de `k`.
8. **Línea 36**: el tope (`heap[0]`) es el mínimo entre los `k` mayores, o sea el k-ésimo mayor.

## 5. Paso a paso con un ejemplo

Entrada: `nums = [3,2,1,5,6,4]`, `k = 2`.

| Paso | Número | Heap tras push | ¿Tamaño > k? | Acción | Heap final del paso |
|---|---|---|---|---|---|
| 1 | `3` | `[3]` | no | - | `[3]` |
| 2 | `2` | `[2,3]` | no | - | `[2,3]` |
| 3 | `1` | `[1,3,2]` | sí (3 > 2) | pop quita `1` | `[2,3]` |
| 4 | `5` | `[2,3,5]` | sí | pop quita `2` | `[3,5]` |
| 5 | `6` | `[3,5,6]` | sí | pop quita `3` | `[5,6]` |
| 6 | `4` | `[4,6,5]` | sí | pop quita `4` | `[5,6]` |

Fin del recorrido (línea 36): `heap[0] = 5`. Resultado: **5**, correcto para `k = 2`.

## 6. Complejidad

- **Tiempo: O(n log k)**. Cada uno de los `n` números hace un push y, si aplica, un pop, ambos O(log k) sobre un heap de tamaño `k`.
- **Espacio: O(k)** para el heap.
