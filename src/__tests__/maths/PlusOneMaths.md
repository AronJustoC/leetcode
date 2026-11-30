# 1.9.12. Plus One (LeetCode #66)

> `solution.ts` es un stub (`Not implemented`). No se modificó; el código de referencia está en la sección 3.

## 1. Planteamiento y premisa

Dado un entero representado como arreglo de dígitos (el más significativo primero, sin ceros a la izquierda), devuelve el arreglo del entero + 1.

Restricciones: 1 ≤ longitud ≤ 100, cada dígito entre 0 y 9.

## 2. Enfoque

Simular la suma de abajo hacia arriba. Solo hay acarreo si el dígito es 9. Recorro desde el último dígito:

- Si el dígito es menor que 9, lo incremento y termino: no hay más acarreo.
- Si es 9, lo dejo en 0 y sigo con el anterior.

Si todos eran 9 (por ejemplo `[9,9]`), el bucle termina sin retorno y el resultado tiene un dígito más: `1` seguido de ceros.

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

1. **Línea 1:** firma. Recibe el arreglo de dígitos y devuelve el arreglo resultante.
2. **Línea 2:** recorre desde el último índice hacia el primero (menos significativo primero).
3. **Línea 3:** si el dígito no es 9, no hay acarreo.
4. **Línea 4:** suma 1 al dígito. Modifica `digits` en el sitio.
5. **Línea 5:** devuelve el arreglo; no hay más acarreo que propagar.
6. **Línea 6:** cierra el `if`.
7. **Línea 7:** el dígito era 9: lo pone a 0 y propaga el acarreo.
8. **Línea 8:** cierra el bucle.
9. **Línea 9:** todos los dígitos eran 9; el resultado es `1` seguido de ceros (ya están en 0), así que se antepone un `1`.
10. **Línea 10:** cierra la función.

Nota: la solución modifica `digits`. Si el llamador necesita conservar la entrada, usar `[...digits]` antes del bucle.

## 5. Paso a paso con `digits = [1, 9, 9]`

Estado inicial: `[1, 9, 9]`.

| `i` | `digits[i]` | ¿< 9? | Acción | Estado tras el paso |
|---|---|---|---|---|
| 2 | 9 | No | `digits[2] = 0` | `[1, 9, 0]` |
| 1 | 9 | No | `digits[1] = 0` | `[1, 0, 0]` |
| 0 | 1 | Sí | `digits[0] = 2`, devuelve | `[2, 0, 0]` |

Resultado: `[2, 0, 0]` (199 + 1 = 200).

## 6. Complejidad

- **Tiempo:** O(n). En el peor caso (`[9,9,...,9]`) se recorre todo el arreglo y luego se copia con el `1` nuevo.
- **Espacio:** O(1) extra cuando hay un dígito menor que 9 (se modifica en sitio). O(n) en el peor caso, porque se crea el arreglo `[1, ...digits]`.
