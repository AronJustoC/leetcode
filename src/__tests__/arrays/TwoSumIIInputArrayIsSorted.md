# Two Sum II - Input Array Is Sorted (167)

## 1. Planteamiento y premisa

Dado `numbers` ordenado de forma no decreciente (indexado desde 1), devolver los índices `[index1, index2]` (1-based, `index1 < index2`) de dos elementos que sumen `target`.

Restricciones clave:
- Existe exactamente una solución.
- No se puede usar el mismo elemento dos veces.
- Espacio extra constante: O(1).

## 2. Enfoque

Dos punteros, uno al inicio (`left`) y otro al final (`right`) del array ordenado.

- Si `suma < target`, hay que subir la suma: mover `left` hacia la derecha.
- Si `suma > target`, hay que bajar la suma: mover `right` hacia la izquierda.

Por qué funciona: si `numbers[left] + numbers[right] < target`, `numbers[left]` no puede formar par con ningún elemento a su izquierda de `right` (todos son <= `numbers[right]`, así que la suma sería aún menor). Por tanto, descartarlo es seguro. El análogo aplica a `right`.

## 3. Código de referencia

```ts
export function twoSum(numbers: number[], target: number): number[] {
  let left = 0;
  let right = numbers.length - 1;
  while (left < right) {
    const sum = numbers[left] + numbers[right];
    if (sum === target) return [left + 1, right + 1];
    if (sum < target) left++;
    else right--;
  }
  return [];
}
```

## 4. Explicación línea por línea

1. Línea 1: firma. Recibe el array ordenado y el objetivo; devuelve los índices 1-based.
2. Línea 2: `left` apunta al menor valor candidato (inicio del array).
3. Línea 3: `right` apunta al mayor valor candidato (final del array).
4. Línea 4: el bucle se detiene cuando los punteros se cruzan; si llega aquí, no hay par (no ocurre por la premisa).
5. Línea 5: suma del par actual.
6. Línea 6: si coincide con `target`, se devuelve la respuesta sumando 1 a cada índice (el problema es 1-based).
7. Línea 7: suma demasiado pequeña; el único modo de crecerla es avanzar `left`.
8. Línea 8: suma demasiado grande; se reduce retrocediendo `right`.
9. Línea 9: cierre del bucle.
10. Línea 10: salida de seguridad; nunca se alcanza con una entrada válida.

## 5. Paso a paso

Entrada: `numbers = [2, 7, 11, 15]`, `target = 9`.

| Paso | left | right | valores | suma | acción |
|---|---|---|---|---|---|
| 1 | 0 | 3 | 2, 15 | 17 | 17 > 9, right-- |
| 2 | 0 | 2 | 2, 11 | 13 | 13 > 9, right-- |
| 3 | 0 | 1 | 2, 7 | 9 | 9 = 9, devolver `[1, 2]` |

## 6. Complejidad

- Tiempo: O(n). Cada iteración mueve un puntero y ninguno retrocede.
- Espacio: O(1). Solo dos índices y una suma.
