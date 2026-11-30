# MoveZeroes (1.6.12)

Fuente: LeetCode #283. `solution.ts` es un stub; el código de referencia está en este archivo y no se modificó.

## 1. Planteamiento y premisa

Se da un arreglo de enteros `nums`. Hay que mover todos los 0 al final, manteniendo el orden relativo de los no ceros, y hacerlo in-place (sin crear una copia del arreglo).

Restricciones: `1 <= nums.length <= 10^4`, `-2^31 <= nums[i] <= 2^31 - 1`.

Follow-up: minimizar el número de operaciones. Esta versión no lo cumple: escribe ceros aunque ya estén al final.

## 2. Enfoque

Se usan dos punteros:

- `read` recorre todo el arreglo.
- `write` marca la siguiente posición libre para un no cero.

Cada no cero encontrado se copia en `write`, que avanza. Al terminar, las posiciones desde `write` hasta el final quedan libres y se rellenan con 0. El orden de los no ceros se conserva porque se copian en el mismo orden en que aparecen.

## 3. Código de referencia

```ts
export function moveZeroes(nums: number[]): void {
  let write = 0;
  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== 0) {
      nums[write] = nums[read];
      write++;
    }
  }
  for (let i = write; i < nums.length; i++) {
    nums[i] = 0;
  }
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Recibe `nums` y no devuelve nada, porque modifica el arreglo.
2. **Línea 2**: `write` apunta a la siguiente posición donde colocar un no cero.
3. **Línea 3**: `read` recorre el arreglo de izquierda a derecha.
4. **Línea 4**: solo actúa sobre los no ceros.
5. **Línea 5**: copia el no cero en la posición `write`. Como `write <= read`, nunca se pisa un valor que aún falta leer.
6. **Línea 6**: avanza `write`, porque esa posición ya quedó ocupada.
7. **Línea 7**: cierra el `if`. Los ceros se omiten.
8. **Línea 8**: cierra el primer `for`.
9. **Línea 9**: desde `write` hasta el final quedan posiciones sobrantes.
10. **Línea 10**: las rellena con 0.
11. **Línea 11**: cierra el segundo `for`.
12. **Línea 12**: cierra la función.

## 5. Paso a paso

Entrada: `nums = [0, 1, 0, 3, 12]`. Resultado esperado: `[1, 3, 12, 0, 0]`.

Estado inicial: `write = 0`, `nums = [0, 1, 0, 3, 12]`.

Primera pasada:

- `read = 0`, valor 0: se omite. Estado: `write=0`, `nums=[0, 1, 0, 3, 12]`.
- `read = 1`, valor 1: `nums[0] = 1`, `write = 1`. Estado: `write=1`, `nums=[1, 1, 0, 3, 12]`.
- `read = 2`, valor 0: se omite. Estado sin cambios.
- `read = 3`, valor 3: `nums[1] = 3`, `write = 2`. Estado: `write=2`, `nums=[1, 3, 0, 3, 12]`.
- `read = 4`, valor 12: `nums[2] = 12`, `write = 3`. Estado: `write=3`, `nums=[1, 3, 12, 3, 12]`.

Segunda pasada, desde `i = write = 3`:

- `i = 3`: `nums[3] = 0`. Estado: `nums=[1, 3, 12, 0, 12]`.
- `i = 4`: `nums[4] = 0`. Estado: `nums=[1, 3, 12, 0, 0]`.

Resultado: `[1, 3, 12, 0, 0]`.

## 6. Complejidad

- Tiempo: O(n), dos pasadas sobre el arreglo.
- Espacio: O(1), solo dos punteros y sin copias.
