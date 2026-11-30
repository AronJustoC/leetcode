# 1.6.24. Product of Array Except Self (LeetCode #238)

## 1. Planteamiento y premisa

Dado `nums`, devolver `answer` donde `answer[i]` es el producto de todos los elementos excepto `nums[i]`. Debe ejecutarse en O(n) y sin división. Se garantiza que los productos caben en 32 bits.

Restricciones: `2 <= nums.length <= 10^5`, `-30 <= nums[i] <= 30`.

Follow-up: O(1) de espacio extra (el arreglo de salida no cuenta).

Nota: `solution.ts` es un stub (`throw new Error('Not implemented')`). No se modificó. El código de abajo es la referencia.

## 2. Enfoque

`answer[i] = prefijo(i) * sufijo(i)`, donde prefijo(i) es el producto de `nums[0..i-1]` y sufijo(i) el de `nums[i+1..n-1]`. Se calcula en dos pasadas sobre el propio arreglo de salida:

1. Por la izquierda se guarda en `answer[i]` el prefijo acumulado.
2. Por la derecha se multiplica `answer[i]` por el sufijo acumulado.

Sin división, así que los ceros no son un problema.

## 3. Código de referencia

```ts
export function productExceptSelf(nums: number[]): number[] {
  const n = nums.length;
  const answer = new Array<number>(n);
  let prefix = 1;
  for (let i = 0; i < n; i++) {
    answer[i] = prefix;
    prefix *= nums[i];
  }
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    answer[i] *= suffix;
    suffix *= nums[i];
  }
  return answer;
}
```

## 4. Explicación línea por línea

1. Línea 1: firma; devuelve el arreglo de productos.
2. Línea 2: longitud de `nums`.
3. Línea 3: arreglo de salida con `n` posiciones.
4. Línea 4: `prefix` es el producto de los elementos a la izquierda; empieza en 1 (elemento neutro).
5. Línea 5: primera pasada, de izquierda a derecha.
6. Línea 6: guarda en `answer[i]` el producto de todo lo que está a la izquierda de `i`.
7. Línea 7: incorpora `nums[i]` al prefijo para la siguiente posición.
8. Línea 8: cierra el `for`.
9. Línea 9: `suffix` es el producto de los elementos a la derecha; empieza en 1.
10. Línea 10: segunda pasada, de derecha a izquierda.
11. Línea 11: multiplica lo ya guardado por el producto de la derecha.
12. Línea 12: incorpora `nums[i]` al sufijo.
13. Línea 13: cierra el `for`.
14. Línea 14: devuelve el resultado.
15. Línea 15: cierra la función.

## 5. Paso a paso con ejemplo

Entrada: `nums = [1,2,3,4]` (salida esperada `[24,12,8,6]`).

Pasada izquierda (guarda prefijos):

| i | `answer[i]` = prefix | `prefix` después |
|---|----------------------|------------------|
| 0 | 1 | 1 |
| 1 | 1 | 2 |
| 2 | 2 | 6 |
| 3 | 6 | 24 |

`answer = [1, 1, 2, 6]`.

Pasada derecha (multiplica por sufijos):

| i | `answer[i]` antes | `suffix` antes | `answer[i]` después | `suffix` después |
|---|-------------------|----------------|---------------------|------------------|
| 3 | 6 | 1 | 6 | 4 |
| 2 | 2 | 4 | 8 | 12 |
| 1 | 1 | 12 | 12 | 24 |
| 0 | 1 | 24 | 24 | 24 |

Resultado: `[24, 12, 8, 6]`.

## 6. Complejidad

- Tiempo: O(n), dos pasadas.
- Espacio: O(1) extra; solo `prefix` y `suffix`. El arreglo de salida no cuenta, como pide el follow-up.
