# RemoveDuplicatesFromSortedArray (1.6.15)

Fuente: LeetCode #26. `solution.ts` es un stub; el código de referencia está en este archivo y no se modificó.

## 1. Planteamiento y premisa

Se da un arreglo `nums` ordenado en orden no decreciente. Hay que eliminar los duplicados in-place para que cada valor único aparezca una sola vez, manteniendo el orden relativo. Hay que devolver `k`, el número de únicos, y dejar esos `k` valores al inicio del arreglo. Lo que quede después de `k` no importa.

Restricciones: `1 <= nums.length <= 3 * 10^4`, `-100 <= nums[i] <= 100`, `nums` ordenado.

## 2. Enfoque

Dos punteros, en el mismo arreglo:

- `i` recorre todos los valores.
- `k` es la posición donde se escribe el siguiente valor único.

Como el arreglo está ordenado, los duplicados son consecutivos. Un valor se escribe solo si es distinto del último valor escrito, que está en `nums[k - 1]`. Así el prefijo `nums[0..k-1]` siempre contiene los únicos en orden.

Escribir en `nums[k]` nunca pisa un valor que aún falta leer, porque `k <= i` en todo momento.

## 3. Código de referencia

```ts
export function removeDuplicates(nums: number[]): number {
  let k = 0;
  for (let i = 0; i < nums.length; i++) {
    if (k === 0 || nums[i] !== nums[k - 1]) {
      nums[k] = nums[i];
      k++;
    }
  }
  return k;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Recibe `nums` y devuelve `k`, el número de únicos.
2. **Línea 2**: `k` es el tamaño del prefijo de únicos y la posición de escritura.
3. **Línea 3**: `i` recorre todo el arreglo.
4. **Línea 4**: escribe si es el primer valor (`k === 0`) o si es distinto del último único escrito (`nums[k - 1]`).
5. **Línea 5**: copia el valor nuevo a la posición `k`.
6. **Línea 6**: aumenta el número de únicos.
7. **Línea 7**: cierra el `if`. Los duplicados se omiten.
8. **Línea 8**: cierra el `for`.
9. **Línea 9**: devuelve `k`.
10. **Línea 10**: cierra la función.

## 5. Paso a paso

Entrada: `nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]`. Resultado esperado: `k = 5`, con prefijo `[0, 1, 2, 3, 4]`.

Estado inicial: `k = 0`.

- `i = 0`, valor 0: `k === 0`, escribe `nums[0] = 0`, `k = 1`. Prefijo: `[0]`.
- `i = 1`, valor 0: igual a `nums[0]`, se omite. Prefijo: `[0]`.
- `i = 2`, valor 1: distinto de `nums[0]`, `nums[1] = 1`, `k = 2`. Prefijo: `[0, 1]`.
- `i = 3` e `i = 4`, valores 1: se omiten. Prefijo: `[0, 1]`.
- `i = 5`, valor 2: `nums[2] = 2`, `k = 3`. Prefijo: `[0, 1, 2]`.
- `i = 6`, valor 2: se omite.
- `i = 7`, valor 3: `nums[3] = 3`, `k = 4`. Prefijo: `[0, 1, 2, 3]`.
- `i = 8`, valor 3: se omite.
- `i = 9`, valor 4: `nums[4] = 4`, `k = 5`. Prefijo: `[0, 1, 2, 3, 4]`.

Resultado: `5`.

## 6. Complejidad

- Tiempo: O(n), una pasada.
- Espacio: O(1), in-place.
