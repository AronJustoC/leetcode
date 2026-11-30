# 1.6.18. Remove Element (LeetCode #27)

## 1. Planteamiento y premisa

Dado un arreglo `nums` y un valor `val`, eliminar in-place todas las apariciones de `val`. Los primeros `k` elementos deben ser los distintos de `val` (en cualquier orden). Devolver `k`. Lo que quede después de `k` no importa.

Restricciones: `0 <= nums.length <= 100`, `0 <= nums[i] <= 50`, `0 <= val <= 100`.

Nota: `solution.ts` es un stub (`throw new Error('Not implemented')`). No se modificó. El código de abajo es la referencia.

## 2. Enfoque

Puntero de escritura `k` (two pointers con lectura `i` y escritura `k`). `i` recorre todo el arreglo; `k` solo avanza cuando el elemento leído no es `val`, y copia ese elemento a la posición `k`. Como `k <= i` siempre, nunca se sobreescribe un valor que todavía no se leyó.

## 3. Código de referencia

```ts
export function removeElement(nums: number[], val: number): number {
  let k = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== val) {
      nums[k] = nums[i];
      k++;
    }
  }
  return k;
}
```

## 4. Explicación línea por línea

1. Línea 1: firma; modifica `nums` y devuelve `k`.
2. Línea 2: `k` es la siguiente posición libre para escribir.
3. Línea 3: `i` lee cada posición del arreglo original.
4. Línea 4: solo se conservan los elementos distintos de `val`.
5. Línea 5: copia el elemento en la posición de escritura.
6. Línea 6: avanza la escritura.
7. Línea 7: cierra el `if`.
8. Línea 8: cierra el `for`.
9. Línea 9: `k` es la cantidad de elementos válidos al frente.
10. Línea 10: cierra la función.

## 5. Paso a paso con ejemplo

Entrada: `nums = [0,1,2,2,3,0,4,2]`, `val = 2` (salida esperada `k = 5`).

| i | `nums[i]` | ¿`!== 2`? | Acción | `k` | `nums` tras el paso |
|---|-----------|-----------|--------|-----|---------------------|
| 0 | 0 | sí | `nums[0]=0` | 1 | `[0,1,2,2,3,0,4,2]` |
| 1 | 1 | sí | `nums[1]=1` | 2 | `[0,1,2,2,3,0,4,2]` |
| 2 | 2 | no | se omite | 2 | igual |
| 3 | 2 | no | se omite | 2 | igual |
| 4 | 3 | sí | `nums[2]=3` | 3 | `[0,1,3,2,3,0,4,2]` |
| 5 | 0 | sí | `nums[3]=0` | 4 | `[0,1,3,0,3,0,4,2]` |
| 6 | 4 | sí | `nums[4]=4` | 5 | `[0,1,3,0,4,0,4,2]` |
| 7 | 2 | no | se omite | 5 | igual |

Resultado: `k = 5`, los primeros 5 son `0,1,3,0,4`, válidos porque el orden no importa y no hay `2`.

## 6. Complejidad

- Tiempo: O(n), una sola pasada.
- Espacio: O(1), solo `k` e `i`, modificación in-place.
