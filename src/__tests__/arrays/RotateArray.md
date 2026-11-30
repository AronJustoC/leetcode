# Rotate Array (189)

## 1. Planteamiento y premisa

Dado `nums`, rotarlo `k` pasos a la derecha **in-place**, sin devolver un array nuevo.

Restricciones: `1 <= nums.length <= 10^5`, `0 <= k <= 10^5` (puede ser mayor que la longitud), valores de 32 bits.

Follow-up: tantas soluciones como sea posible y O(1) de espacio extra.

## 2. Enfoque

Rotar a la derecha `k` es equivalente a:
1. Invertir todo el array.
2. Invertir los primeros `k` elementos.
3. Invertir los `n - k` elementos restantes.

Ejemplo intuitivo: `[1,2,3,4,5,6,7]`, `k = 3` -> invertir todo `[7,6,5,4,3,2,1]` -> invertir los 3 primeros `[5,6,7,4,3,2,1]` -> invertir el resto `[5,6,7,1,2,3,4]`.

Antes se reduce `k` módulo `n`, porque rotar `n` pasos deja el array igual.

## 3. Código de referencia

```ts
export function rotate(nums: number[], k: number): void {
  const n = nums.length;
  const steps = k % n;
  const reverse = (l: number, r: number): void => {
    while (l < r) {
      [nums[l], nums[r]] = [nums[r], nums[l]];
      l++;
      r--;
    }
  };
  reverse(0, n - 1);
  reverse(0, steps - 1);
  reverse(steps, n - 1);
}
```

## 4. Explicación línea por línea

1. Línea 1: firma; modifica `nums` y no devuelve nada.
2. Línea 2: longitud del array.
3. Línea 3: `k` efectivo; las rotaciones de `n` pasos o más se reducen al residuo.
4. Línea 4: función auxiliar que invierte el subarreglo entre `l` y `r`, ambos incluidos.
5. Línea 5: mientras los punteros no se crucen.
6. Línea 6: intercambio de extremos mediante desestructuración.
7. Línea 7: avanza el puntero izquierdo.
8. Línea 8: retrocede el puntero derecho.
9. Línea 9: cierre del bucle.
10. Línea 10: cierre de la función auxiliar.
11. Línea 11: invierte el array completo.
12. Línea 12: invierte los primeros `steps` elementos. Si `steps = 0`, es `reverse(0, -1)`, que no hace nada (`0 < -1` es falso).
13. Línea 13: invierte el resto, desde `steps` hasta el final.
14. Línea 14: cierre de la función.

## 5. Paso a paso

Entrada: `nums = [1,2,3,4,5,6,7]`, `k = 3`, `n = 7`, `steps = 3`.

| Paso | Operación | Estado |
|---|---|---|
| 0 | inicial | [1,2,3,4,5,6,7] |
| 1 | reverse(0, 6) | [7,6,5,4,3,2,1] |
| 2 | reverse(0, 2) | [5,6,7,4,3,2,1] |
| 3 | reverse(3, 6) | [5,6,7,1,2,3,4] |

Resultado correcto: `[5,6,7,1,2,3,4]`.

## 6. Complejidad

- Tiempo: O(n). Cada elemento se toca un número constante de veces (en total ~2n intercambios).
- Espacio: O(1). Solo intercambios in-place y tres índices.
