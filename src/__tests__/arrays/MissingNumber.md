# 1.6.32. Missing Number

> `solution.ts` es un stub (`Not implemented`). El código de referencia está en este archivo; el stub no se modificó.

## 1. Planteamiento y premisa

`nums` contiene `n` números distintos del rango `[0, n]`. Devuelve el único número del rango que falta.

Restricciones: `n == nums.length`, `1 <= n <= 10^4`, `0 <= nums[i] <= n`, valores únicos. Follow-up: O(n) tiempo y O(1) espacio extra.

## 2. Enfoque

La suma de `0..n` es `n(n+1)/2`. La suma de `nums` es esa suma menos el faltante. Restando cada elemento a la suma esperada queda el faltante. Sólo usa una acumulación, así que cumple el follow-up.

Alternativa equivalente: XOR de los índices `0..n` con los valores de `nums`; los pares se cancelan y queda el faltante. Aquí se usa la suma por ser más directa.

## 3. Código de referencia

```ts
export function missingNumber(nums: number[]): number {
  const n = nums.length;
  let missing = (n * (n + 1)) / 2;
  for (let i = 0; i < n; i++) {
    missing -= nums[i];
  }
  return missing;
}
```

## 4. Explicación línea por línea

1. **L1**: firma; recibe `nums` y devuelve el número faltante.
2. **L2**: `n` es la cantidad de elementos; el rango completo es `[0, n]`.
3. **L3**: arranca con la suma esperada de `0..n`, es decir `n(n+1)/2`.
4. **L4**: recorre todos los elementos presentes.
5. **L5**: resta cada valor; lo que queda es el número que no apareció.
6. **L7**: devuelve el faltante.

## 5. Paso a paso

Entrada: `nums = [3,0,1]`, resultado esperado `2`.

| Paso | Operación | missing |
|---|---|---|
| Inicio | n = 3, esperado = 3·4/2 | 6 |
| 1 | missing -= nums[0] = 3 | 3 |
| 2 | missing -= nums[1] = 0 | 3 |
| 3 | missing -= nums[2] = 1 | 2 |

Resultado: `2`.

## 6. Complejidad

- Tiempo: O(n), una pasada.
- Espacio: O(1), sólo escalares.
