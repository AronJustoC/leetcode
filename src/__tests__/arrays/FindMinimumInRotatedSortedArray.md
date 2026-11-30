# 1.6.28. Find Minimum in Rotated Sorted Array

> `solution.ts` es un stub (`Not implemented`). El código de referencia está en este archivo; el stub no se modificó.

## 1. Planteamiento y premisa

Un arreglo ascendente de elementos únicos fue rotado entre 1 y `n` veces. Devuelve su mínimo en tiempo **O(log n)**.

Restricciones: `1 <= n <= 5000`, `-5000 <= nums[i] <= 5000`, elementos únicos.

## 2. Enfoque

Búsqueda binaria. Comparar `nums[mid]` con `nums[right]` indica en qué mitad está el punto de rotación (el mínimo):

- Si `nums[mid] > nums[right]`, la rotación (y el mínimo) está a la derecha de `mid`: `left = mid + 1`.
- Si `nums[mid] <= nums[right]`, el tramo `[mid, right]` está ordenado, así que el mínimo está en `[left, mid]`: `right = mid`.

Se compara con `right` y no con `left` porque, si no hay rotación, `nums[left]` sería el mínimo y la regla lo descartaría correctamente.

## 3. Código de referencia

```ts
export function findMin(nums: number[]): number {
  let left = 0;
  let right = nums.length - 1;
  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] > nums[right]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }
  return nums[left];
}
```

## 4. Explicación línea por línea

1. **L1**: firma; recibe el arreglo rotado y devuelve el mínimo.
2. **L2**: límite izquierdo de la búsqueda.
3. **L3**: límite derecho de la búsqueda.
4. **L4**: mientras queden al menos dos candidatos.
5. **L5**: punto medio sin desbordamiento.
6. **L6**: si `mid` está en la parte alta (mayor que `right`), el mínimo está a la derecha.
7. **L7**: descarta `mid` y todo lo anterior.
8. **L8**: en otro caso el tramo `[mid, right]` está ordenado; el mínimo está en `mid` o a su izquierda.
9. **L9**: conserva `mid` como candidato.
10. **L12**: cuando `left == right`, ese índice es el mínimo.

## 5. Paso a paso

Entrada: `nums = [4,5,6,7,0,1,2]`, resultado esperado `0`.

| Paso | left | right | mid | nums[mid] | nums[right] | Decisión |
|---|---|---|---|---|---|---|
| 1 | 0 | 6 | 3 | 7 | 2 | 7 > 2 → left = 4 |
| 2 | 4 | 6 | 5 | 1 | 2 | 1 <= 2 → right = 5 |
| 3 | 4 | 5 | 4 | 0 | 1 | 0 <= 1 → right = 4 |

Fin: `left == right == 4`. `nums[4] = 0`. Resultado `0`.

## 6. Complejidad

- Tiempo: O(log n), el rango se reduce a la mitad en cada iteración.
- Espacio: O(1).
