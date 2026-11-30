# PlusOne (1.6.9)

Fuente: LeetCode #66. `solution.ts` es un stub; el código de referencia está en este archivo y no se modificó.

## 1. Planteamiento y premisa

Se recibe un entero grande como arreglo de dígitos `digits`, del más significativo al menos significativo, sin ceros a la izquierda. Hay que sumarle 1 y devolver el arreglo resultante.

Restricciones: `1 <= digits.length <= 100`, `0 <= digits[i] <= 9`.

## 2. Enfoque

Sumar 1 se hace como en papel: se empieza por el último dígito.

- Si el dígito es menor que 9, se le suma 1 y se termina; no hay acarreo.
- Si es 9, se convierte en 0 y el acarreo pasa al dígito de la izquierda.
- Si el acarreo sale por el frente (todos eran 9), el resultado tiene un dígito más: se antepone un 1.

Funciona porque solo los 9 propagan el acarreo. En cuanto aparece un dígito menor que 9, la suma queda resuelta ahí.

## 3. Código de referencia

```ts
export function plusOne(digits: number[]): number[] {
  for (let i = digits.length - 1; i >= 0; i--) {
    if (digits[i] < 9) {
      digits[i]++;
      return digits;
    }
    digits[i] = 0;
  }
  return [1, ...digits];
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Recibe `digits` (`number[]`) y devuelve un `number[]`.
2. **Línea 2**: recorre de derecha a izquierda, empezando por el dígito menos significativo.
3. **Línea 3**: comprueba si el dígito actual no produce acarreo.
4. **Línea 4**: suma 1 al dígito. Como era menor que 9, no hay desbordamiento.
5. **Línea 5**: los dígitos de la izquierda no cambian, así que se devuelve el arreglo ya modificado.
6. **Línea 6**: cierra el `if`.
7. **Línea 7**: el dígito era 9. Se deja en 0 y el acarreo sigue hacia la izquierda.
8. **Línea 8**: cierra el `for`. Solo llega aquí si todos los dígitos eran 9.
9. **Línea 9**: acarreo final. El arreglo ya es todo ceros, así que se antepone un 1.
10. **Línea 10**: cierra la función.

## 5. Paso a paso

Entrada: `digits = [4, 3, 9, 9]`. Resultado esperado: `[4, 4, 0, 0]`.

- Estado inicial: `[4, 3, 9, 9]`, `i = 3`.
- Paso 1, `i = 3`: `digits[3] = 9`, no es < 9. Se pone 0 y hay acarreo. Estado: `[4, 3, 9, 0]`.
- Paso 2, `i = 2`: `digits[2] = 9`. Se pone 0 y hay acarreo. Estado: `[4, 3, 0, 0]`.
- Paso 3, `i = 1`: `digits[1] = 3 < 9`. Se suma 1 (queda 4) y se devuelve. Estado: `[4, 4, 0, 0]`.

Caso borde `digits = [9]`: en `i = 0` el 9 pasa a 0, el `for` termina y se devuelve `[1, ...[0]]` = `[1, 0]`.

## 6. Complejidad

- Tiempo: O(n). En el peor caso (`[9, 9, ..., 9]`) recorre todo el arreglo una vez.
- Espacio: O(1) auxiliar. El arreglo de salida crece hasta n + 1 elementos solo en el peor caso.
