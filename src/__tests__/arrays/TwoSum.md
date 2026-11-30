# Two Sum (1)

## 1. Planteamiento y premisa

Dado `nums` y `target`, devolver los índices de dos elementos (distintos) que sumen `target`. Existe exactamente una solución.

Restricciones típicas de LeetCode #1: `2 <= nums.length <= 10^4`, valores en rango de 32 bits.

## 2. Enfoque

Mapa `valor -> índice`. Para cada posición `i`, calcular el complemento `target - nums[i]`:
- Si el complemento ya está en el mapa, su índice `j` es anterior y la respuesta es `[j, i]`.
- Si no, guardar `nums[i] -> i` para futuras búsquedas.

Se consulta antes de insertar, así el mismo elemento nunca se empareja consigo mismo.

Nota: el stub del archivo también declara `twoSumBruteForce` (O(n²)), que no se incluye aquí.

## 3. Código de referencia

```ts
export function twoSum(nums: number[], target: number): number[] {
  const indexByValue = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    const j = indexByValue.get(complement);
    if (j !== undefined) return [j, i];
    indexByValue.set(nums[i], i);
  }
  return [];
}
```

## 4. Explicación línea por línea

1. Línea 1: firma; devuelve los dos índices.
2. Línea 2: mapa `valor -> índice` de los elementos ya recorridos.
3. Línea 3: recorre el array por índice.
4. Línea 4: complemento que completaría la suma con `nums[i]`.
5. Línea 5: busca el complemento en el mapa; `undefined` si no está.
6. Línea 6: si está, devuelve el par (índice anterior, índice actual).
7. Línea 7: guarda el valor actual para que futuros elementos lo encuentren.
8. Línea 8: cierre del `for`.
9. Línea 9: salida de seguridad; no ocurre con entrada válida.
10. Línea 10: cierre de la función.

## 5. Paso a paso

Entrada: `nums = [2, 7, 11, 15]`, `target = 9`.

| i | nums[i] | complemento | ¿en mapa? | mapa después |
|---|---|---|---|---|
| 0 | 2 | 7 | no | {2:0} |
| 1 | 7 | 2 | sí, índice 0 | devuelve `[0, 1]` |

Con `nums = [3, 2, 4]`, `target = 6`: i=0 (comp 3, no; mapa {3:0}); i=1 (comp 4, no; mapa {3:0, 2:1}); i=2 (comp 2, sí en índice 1) devuelve `[1, 2]`.

## 6. Complejidad

- Tiempo: O(n). Una sola pasada con búsquedas O(1) promedio.
- Espacio: O(n) para el mapa.
