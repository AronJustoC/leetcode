# 1.9.14. Multiply Strings (LeetCode #43)

> `solution.ts` es un stub (`Not implemented`). No se modificó; el código de referencia está en la sección 3.

## 1. Planteamiento y premisa

Dados `num1` y `num2` como strings de dígitos (sin ceros a la izquierda, salvo el `0`), devuelve su producto como string.

Restricciones: no usar BigInteger ni convertir las entradas a número entero completo. Longitudes ≤ 200.

## 2. Enfoque

Multiplicación escolar dígito a dígito. El dígito `i` de `num1` (posición de potencia `m−1−i`) por el dígito `j` de `num2` cae en la posición `i + j + 1` del resultado (con `m + n` posiciones). Para cada par:

- `sum` = producto de los dos dígitos + lo que ya había en esa posición.
- La posición `i + j + 1` recibe `sum % 10`.
- El acarreo `floor(sum / 10)` se suma a la posición `i + j`, que se normalizará en una iteración posterior.

Al final se eliminan los ceros a la izquierda. Si no queda nada, el resultado es `"0"`.

## 3. Código de referencia

```ts
export function multiply(num1: string, num2: string): string {
  const m = num1.length;
  const n = num2.length;
  const result = new Array<number>(m + n).fill(0);
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      const sum = (num1.charCodeAt(i) - 48) * (num2.charCodeAt(j) - 48) + result[i + j + 1];
      result[i + j + 1] = sum % 10;
      result[i + j] += Math.floor(sum / 10);
    }
  }
  const digits = result.join('').replace(/^0+/, '');
  return digits === '' ? '0' : digits;
}
```

## 4. Explicación línea por línea

1. **Línea 1:** firma. Recibe dos strings y devuelve un string.
2. **Línea 2:** longitud de `num1`.
3. **Línea 3:** longitud de `num2`.
4. **Línea 4:** arreglo de `m + n` posiciones (el producto tiene como máximo esa cantidad de dígitos), inicializado en 0.
5. **Línea 5:** recorre `num1` de derecha a izquierda.
6. **Línea 6:** recorre `num2` de derecha a izquierda.
7. **Línea 7:** `charCodeAt(i) - 48` convierte el carácter a dígito. `result[i + j + 1]` suma lo ya acumulado en esa posición.
8. **Línea 8:** guarda el dígito menos significativo en la posición `i + j + 1`.
9. **Línea 9:** el resto (acarreo) pasa a la posición `i + j`.
10. **Línea 10:** cierra el bucle interno.
11. **Línea 11:** cierra el bucle externo.
12. **Línea 12:** une los dígitos y quita los ceros a la izquierda.
13. **Línea 13:** si todo eran ceros (producto 0), devuelve `"0"`.
14. **Línea 14:** cierra la función.

## 5. Paso a paso con `num1 = "12"`, `num2 = "34"`

Estado inicial: `m = 2`, `n = 2`, `result = [0, 0, 0, 0]`.

| `i` (dígito) | `j` (dígito) | `sum` | Cambio | `result` tras el paso |
|---|---|---|---|---|
| 1 (2) | 1 (4) | 8 + 0 = 8 | `result[3] = 8`, `result[2] += 0` | `[0, 0, 0, 8]` |
| 1 (2) | 0 (3) | 6 + 0 = 6 | `result[2] = 6`, `result[1] += 0` | `[0, 0, 6, 8]` |
| 0 (1) | 1 (4) | 4 + 6 = 10 | `result[2] = 0`, `result[1] += 1` | `[0, 1, 0, 8]` |
| 0 (1) | 0 (3) | 3 + 1 = 4 | `result[1] = 4`, `result[0] += 0` | `[0, 4, 0, 8]` |

Resultado: `"0408"` → sin ceros a la izquierda → `"408"` (12 × 34 = 408).

## 6. Complejidad

- **Tiempo:** O(m · n). Cada par de dígitos se procesa una vez.
- **Espacio:** O(m + n) para el arreglo de resultado.
