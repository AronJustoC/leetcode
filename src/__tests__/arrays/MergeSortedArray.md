# 1.6.20. Merge Sorted Array (LeetCode #88)

## 1. Planteamiento y premisa

Se dan `nums1` (longitud `m + n`, con los primeros `m` válidos y los últimos `n` en cero) y `nums2` (longitud `n`), ambos ordenados de forma no decreciente. Hay que combinarlos dentro de `nums1` sin devolver un nuevo arreglo.

Restricciones: `0 <= m, n <= 200`, `1 <= m + n <= 200`, valores en `[-10^9, 10^9]`.

Follow-up: resolver en O(m + n).

Nota: `solution.ts` es un stub (`throw new Error('Not implemented')`). No se modificó. El código de abajo es la referencia.

## 2. Enfoque

Llenar `nums1` desde el final. En `nums1` hay espacio libre exactamente al final, así que colocar el mayor de los dos extremos (`nums1[i]` y `nums2[j]`) en la posición `k` nunca pisa un valor de `nums1` que aún no se haya comparado. Cuando `nums2` se agota, lo que sobra de `nums1` ya está en su lugar.

## 3. Código de referencia

```ts
export function merge(nums1: number[], m: number, nums2: number[], n: number): void {
  let i = m - 1;
  let j = n - 1;
  let k = m + n - 1;
  while (j >= 0) {
    if (i >= 0 && nums1[i] > nums2[j]) {
      nums1[k] = nums1[i];
      i--;
    } else {
      nums1[k] = nums2[j];
      j--;
    }
    k--;
  }
}
```

## 4. Explicación línea por línea

1. Línea 1: firma; modifica `nums1` in-place, no devuelve nada.
2. Línea 2: `i` apunta al último elemento válido de `nums1`.
3. Línea 3: `j` apunta al último elemento de `nums2`.
4. Línea 4: `k` es la posición de escritura, la última de `nums1`.
5. Línea 5: mientras queden elementos de `nums2` por colocar...
6. Línea 6: ...si aún hay valores de `nums1` y el de `nums1` es mayor...
7. Línea 7: ...se copia ese valor a `k`.
8. Línea 8: avanza el puntero de `nums1` hacia atrás.
9. Línea 9: si no, el mayor es el de `nums2` (o `nums1` se agotó).
10. Línea 10: se copia el valor de `nums2` a `k`.
11. Línea 11: avanza el puntero de `nums2`.
12. Línea 12: cierra el `if`/`else`.
13. Línea 13: la posición de escritura retrocede tras cada colocación.
14. Línea 14: cierra el `while`.
15. Línea 15: cierra la función. Si `i >= 0` al terminar, esos valores ya estaban en su sitio.

## 5. Paso a paso con ejemplo

Entrada: `nums1 = [1,2,3,0,0,0]`, `m = 3`, `nums2 = [2,5,6]`, `n = 3`.

Estado inicial: `i=2`, `j=2`, `k=5`.

| Paso | Comparación | Acción | `i` | `j` | `k` | `nums1` |
|------|-------------|--------|-----|-----|-----|---------|
| 1 | `3 > 6`? no | `nums1[5]=6`, `j--` | 2 | 1 | 4 | `[1,2,3,0,0,6]` |
| 2 | `3 > 5`? no | `nums1[4]=5`, `j--` | 2 | 0 | 3 | `[1,2,3,0,5,6]` |
| 3 | `3 > 2`? sí | `nums1[3]=3`, `i--` | 1 | 0 | 2 | `[1,2,3,3,5,6]` |
| 4 | `2 > 2`? no | `nums1[2]=2`, `j--` | 1 | -1 | 1 | `[1,2,2,3,5,6]` |

Fin: `j < 0`. Resultado: `[1,2,2,3,5,6]`.

## 6. Complejidad

- Tiempo: O(m + n), cada paso consume un elemento de `nums1` o `nums2`.
- Espacio: O(1), in-place.
