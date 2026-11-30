# 1.9.16. Product of Array Except Self (maths) (LeetCode #238)

> `solution.ts` es un stub (`Not implemented`). No se modificó; el código de referencia está en la sección 3.

## 1. Planteamiento y premisa

Dado `nums`, devuelve `answer` donde `answer[i]` es el producto de todos los elementos excepto `nums[i]`.

Restricciones: debe ser O(n) y sin división. Follow-up: O(1) de espacio extra (sin contar el arreglo de salida).

## 2. Enfoque

`answer[i] = (producto de los elementos a la izquierda de i) × (producto de los elementos a la derecha de i)`.

Se hacen dos pasadas sobre el mismo arreglo de salida:

1. **Pasada izquierda a derecha:** `answer[i]` guarda el prefijo `nums[0] × … × nums[i−1]`.
2. **Pasada derecha a izquierda:** un acumulador `suffix` lleva el producto de la derecha, y se multiplica por `answer[i]`.

No hay división, así que los ceros no son un problema.

## 3. Código de referencia

```ts
export function productExceptSelf(nums: number[]): number[] {
  const n = nums.length;
  const answer = new Array<number>(n);
  answer[0] = 1;
  for (let i = 1; i < n; i++) {
    answer[i] = answer[i - 1] * nums[i - 1];
  }
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    answer[i] = (answer[i] * suffix) || 0;
    suffix *= nums[i];
  }
  return answer;
}
```

## 4. Explicación línea por línea

1. **Línea 1:** firma. Recibe `nums` y devuelve el arreglo de productos.
2. **Línea 2:** longitud del arreglo.
3. **Línea 3:** arreglo de salida de tamaño `n`.
4. **Línea 4:** el prefijo antes del índice 0 es el producto vacío, 1.
5. **Línea 5:** pasada izquierda a derecha.
6. **Línea 6:** `answer[i]` = producto de `nums[0..i−1]`, usando el valor ya calculado de `answer[i−1]`.
7. **Línea 7:** cierra el bucle.
8. **Línea 8:** `suffix` es el producto de `nums[i+1..n−1]`; empieza vacío (1).
9. **Línea 9:** pasada derecha a izquierda.
10. **Línea 10:** multiplica el prefijo por el sufijo. El `|| 0` convierte `-0` en `0`, porque `Object.is(-0, 0)` es `false` en tests.
11. **Línea 11:** incorpora `nums[i]` al sufijo para el índice siguiente (a la izquierda).
12. **Línea 12:** cierra el bucle.
13. **Línea 13:** devuelve la salida.
14. **Línea 14:** cierra la función.

## 5. Paso a paso con `nums = [1, 2, 3, 4]`

Pasada 1 (prefijos):

| `i` | `answer[i]` = `answer[i−1] × nums[i−1]` | `answer` |
|---|---|---|
| 0 | `1` (fijo) | `[1, _, _, _]` |
| 1 | `1 × 1` = 1 | `[1, 1, _, _]` |
| 2 | `1 × 2` = 2 | `[1, 1, 2, _]` |
| 3 | `2 × 3` = 6 | `[1, 1, 2, 6]` |

Pasada 2 (sufijos), `suffix` empieza en 1:

| `i` | `answer[i] × suffix` | `answer[i]` nuevo | `suffix` después (`× nums[i]`) |
|---|---|---|---|
| 3 | `6 × 1` | `6` | `1 × 4` = 4 |
| 2 | `2 × 4` | `8` | `4 × 3` = 12 |
| 1 | `1 × 12` | `12` | `12 × 2` = 24 |
| 0 | `1 × 24` | `24` | — |

Resultado: `[24, 12, 8, 6]`.

## 6. Complejidad

- **Tiempo:** O(n). Dos pasadas lineales.
- **Espacio:** O(1) extra. Solo se usan `suffix` y los índices. El arreglo de salida no cuenta, como pide el follow-up.
