# 1.6.26. Maximum Subarray

> `solution.ts` es un stub (`Not implemented`). El código de referencia está en este archivo; el stub no se modificó.

## 1. Planteamiento y premisa

Dado `nums` (enteros, posiblemente negativos), encuentra la suma del subarreglo contiguo no vacío con mayor suma.

Restricciones: `1 <= n <= 10^5`, `-10^4 <= nums[i] <= 10^4`. Follow-up: una versión divide y vencerás (opcional, no implementada aquí).

## 2. Enfoque

Algoritmo de Kadane. Para cada posición `i` se calcula la mejor suma de un subarreglo que **termina en `i`**: o se extiende el anterior (`current + nums[i]`) o se empieza de nuevo en `nums[i]`. Ese máximo local se compara con el mejor global.

Funciona porque un prefijo con suma negativa nunca ayuda a un subarreglo que venga después: siempre es mejor empezar de cero.

## 3. Código de referencia

```ts
export function maxSubArray(nums: number[]): number {
  let current = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i]);
    best = Math.max(best, current);
  }
  return best;
}
```

## 4. Explicación línea por línea

1. **L1**: firma; recibe `nums` y devuelve la suma máxima.
2. **L2**: `current` es la mejor suma que termina en el índice 0.
3. **L3**: `best` es la mejor suma global, inicializada igual que `current`.
4. **L4**: recorre desde el índice 1 (el 0 ya está usado).
5. **L5**: termina en `i` extendiendo el subarreglo anterior o empezando en `nums[i]`.
6. **L6**: actualiza el máximo global.
7. **L8**: devuelve la mejor suma encontrada.

## 5. Paso a paso

Entrada: `nums = [-2,1,-3,4,-1,2,1,-5,4]`, resultado esperado `6`.

| i | nums[i] | current = max(nums[i], current + nums[i]) | best = max(best, current) |
|---|---|---|---|
| 0 | -2 | -2 (inicial) | -2 |
| 1 | 1 | max(1, -1) = 1 | 1 |
| 2 | -3 | max(-3, -2) = -2 | 1 |
| 3 | 4 | max(4, 2) = 4 | 4 |
| 4 | -1 | max(-1, 3) = 3 | 4 |
| 5 | 2 | max(2, 5) = 5 | 5 |
| 6 | 1 | max(1, 6) = 6 | 6 |
| 7 | -5 | max(-5, 1) = 1 | 6 |
| 8 | 4 | max(4, 5) = 5 | 6 |

Resultado: `6` (subarreglo `[4,-1,2,1]`).

## 6. Complejidad

- Tiempo: O(n), una sola pasada.
- Espacio: O(1), sólo dos variables.
