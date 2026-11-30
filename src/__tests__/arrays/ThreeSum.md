# 3Sum (15)

## 1. Planteamiento y premisa

Dado `nums`, devolver todas las tripletas de valores distintos por posición (`i != j != k`) cuya suma sea 0, sin tripletas repetidas. El orden de salida no importa.

Restricciones: `3 <= nums.length <= 3000`, valores en `[-10^5, 10^5]`.

## 2. Enfoque

Ordenar. Fijar `i`, y para cada `i` usar dos punteros `j = i+1` y `k = n-1` sobre el resto:

- `suma < 0`: subir la suma, avanzar `j`.
- `suma > 0`: bajarla, retroceder `k`.
- `suma == 0`: guardar la tripleta y mover ambos punteros, saltando duplicados.

Para evitar repetidos:
- Si `nums[i]` es igual al anterior, se salta `i` (todas sus tripletas ya salieron).
- Tras encontrar una tripleta, se avanza `j` y se retrocede `k` mientras el valor sea igual al anterior.

## 3. Código de referencia

```ts
export function threeSum(nums: number[]): number[][] {
  const sorted = [...nums].sort((a, b) => a - b);
  const n = sorted.length;
  const result: number[][] = [];
  for (let i = 0; i < n - 2; i++) {
    if (i > 0 && sorted[i] === sorted[i - 1]) continue;
    let j = i + 1;
    let k = n - 1;
    while (j < k) {
      const sum = sorted[i] + sorted[j] + sorted[k];
      if (sum < 0) {
        j++;
      } else if (sum > 0) {
        k--;
      } else {
        result.push([sorted[i], sorted[j], sorted[k]]);
        while (j < k && sorted[j] === sorted[j + 1]) j++;
        while (j < k && sorted[k] === sorted[k - 1]) k--;
        j++;
        k--;
      }
    }
  }
  return result;
}
```

## 4. Explicación línea por línea

1. Línea 1: firma; devuelve la lista de tripletas.
2. Línea 2: copia ordenada de `nums`.
3. Línea 3: longitud del array.
4. Línea 4: acumulador de resultados.
5. Línea 5: fija el primer elemento `i`; `n - 2` deja espacio para `j` y `k`.
6. Línea 6: si `nums[i]` repite al anterior, ya se generaron sus tripletas; se salta para no duplicar.
7. Línea 7: segundo puntero, después de `i`.
8. Línea 8: tercer puntero, al final.
9. Línea 9: mientras no se crucen.
10. Línea 10: suma de la tripleta actual.
11. Línea 11: suma negativa, insuficiente.
12. Línea 12: avanzar `j` para subir la suma.
13. Línea 13: suma positiva, excesiva.
14. Línea 14: retroceder `k` para bajar la suma.
15. Línea 15: suma exactamente 0; tripleta válida.
16. Línea 16: se guarda la tripleta.
17. Línea 17: salta duplicados del segundo elemento.
18. Línea 18: salta duplicados del tercer elemento.
19. Línea 19: avanza `j` más allá del valor ya usado.
20. Línea 20: retrocede `k` más allá del valor ya usado.
21. Líneas 21 a 25: cierres de bloques, `for` y `return result` en la línea 24.

Nota: la línea 24 de la función es `return result;` y la línea 25 cierra la función.

## 5. Paso a paso

Entrada: `nums = [-1, 0, 1, 2, -1, -4]`. Ordenado: `[-4, -1, -1, 0, 1, 2]`.

| i | j | k | suma | acción |
|---|---|---|---|---|
| 0 (-4) | 1 | 5 | -4-1+2 = -3 < 0 | j++ |
| 0 | 2 | 5 | -4-1+2 = -3 < 0 | j++ (hasta j=5, fin) |
| 1 (-1) | 2 | 5 | -1-1+2 = 0 | push [-1,-1,2]; j=3, k=4 |
| 1 | 3 | 4 | -1+0+1 = 0 | push [-1,0,1]; j=4, k=3, fin |
| 2 (-1) | | | sorted[2] = sorted[1] | continue (duplicado) |
| 3 (0) | 4 | 5 | 0+1+2 = 3 > 0 | k-- (fin) |

Resultado: `[[-1,-1,2],[-1,0,1]]`.

## 6. Complejidad

- Tiempo: O(n²). Sort O(n log n) y los dos punteros anidados O(n²).
- Espacio: O(1) extra sin contar el resultado (la copia ordenada es O(n); in-place sería O(1)).
