# ContainsDuplicateII (1.6.13)

Fuente: LeetCode #219. `solution.ts` es un stub; el código de referencia está en este archivo y no se modificó.

## 1. Planteamiento y premisa

Se da un arreglo de enteros `nums` y un entero `k`. Hay que devolver `true` si existen dos índices distintos `i` y `j` con `nums[i] == nums[j]` y `|i - j| <= k`; si no, `false`.

Restricciones: `1 <= nums.length <= 10^5`, `-10^9 <= nums[i] <= 10^9`, `0 <= k <= 10^5`.

## 2. Enfoque

Se mantiene una ventana deslizante de los últimos `k` valores en un `Set`.

- Al llegar a `nums[i]`, si ya está en la ventana, hay un duplicado a distancia `<= k`: se devuelve `true`.
- Si no está, se agrega.
- Si la ventana supera `k` elementos, se quita `nums[i - k]`, que ya queda fuera de rango para los siguientes índices.

Como nunca se agrega un valor repetido (se devuelve antes), el `Set` es exactamente la ventana, y `has` decide en O(1).

## 3. Código de referencia

```ts
export function containsNearbyDuplicate(nums: number[], k: number): boolean {
  const recent = new Set<number>();
  for (let i = 0; i < nums.length; i++) {
    if (recent.has(nums[i])) return true;
    recent.add(nums[i]);
    if (recent.size > k) recent.delete(nums[i - k]);
  }
  return false;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Recibe `nums` y `k`, y devuelve un `boolean`.
2. **Línea 2**: `recent` es la ventana de valores vistos recientemente. Se llama `recent` para no sombrear el `window` global.
3. **Línea 3**: recorre el arreglo por índice, porque se necesita `i` para la distancia.
4. **Línea 4**: si el valor ya está en la ventana, hay dos índices a distancia `<= k`.
5. **Línea 5**: agrega el valor actual a la ventana.
6. **Línea 6**: si la ventana tiene `k + 1` elementos, saca el que quedó fuera: `nums[i - k]`.
7. **Línea 7**: cierra el `for`.
8. **Línea 8**: si no hubo coincidencias, devuelve `false`.
9. **Línea 9**: cierra la función.

## 5. Paso a paso

Entrada: `nums = [1, 2, 3, 1, 2, 3]`, `k = 2`. Resultado esperado: `false`.

Estado inicial: `recent = {}`.

- `i = 0`, valor 1: no está. Agrega. Estado: `{1}`.
- `i = 1`, valor 2: no está. Agrega. Estado: `{1, 2}`.
- `i = 2`, valor 3: no está. Agrega, size 3 > 2, quita `nums[0] = 1`. Estado: `{2, 3}`.
- `i = 3`, valor 1: no está (ya salió). Agrega, size 3, quita `nums[1] = 2`. Estado: `{3, 1}`.
- `i = 4`, valor 2: no está. Agrega, size 3, quita `nums[2] = 3`. Estado: `{1, 2}`.
- `i = 5`, valor 3: no está. Agrega, size 3, quita `nums[3] = 1`. Estado: `{2, 3}`.

Termina el recorrido sin coincidencias: `false`.

Caso `nums = [1, 2, 3, 1]`, `k = 3`: en `i = 3` el valor 1 ya está en `{1, 2, 3}`, así que devuelve `true`.

## 6. Complejidad

- Tiempo: O(n). Cada operación sobre el `Set` es O(1) promedio.
- Espacio: O(min(n, k)), porque la ventana nunca tiene más de `k` elementos (más uno transitorio).
