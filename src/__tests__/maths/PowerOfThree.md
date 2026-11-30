# 1.9.17. Power of Three (LeetCode #326)

> `solution.ts` es un stub (`Not implemented`). No se modificó; el código de referencia está en la sección 3.

## 1. Planteamiento y premisa

Dado `n` en int32, devuelve `true` si existe `x` tal que `n = 3ˣ`. Follow-up: sin bucles ni recursión.

Hay que descartar `0` y los negativos, porque ninguna potencia de 3 los iguala.

## 2. Enfoque

Como `n` está acotado a int32, solo hay un número finito de potencias de 3. La mayor es `3¹⁹ = 1 162 261 467`. Si `n` es potencia de 3, entonces `n` divide a `3¹⁹` (porque `3ˣ` divide a `3¹⁹` para `x ≤ 19`). Y al revés: los divisores positivos de `3¹⁹` son exactamente las potencias de 3 (la factorización prima solo tiene el 3).

Basta con comprobar `n > 0` y `3¹⁹ % n === 0`. Es O(1), sin bucles.

## 3. Código de referencia

```ts
export function isPowerOfThree(n: number): boolean {
  const MAX_POW3 = 1162261467; // 3^19, la mayor potencia de 3 en int32
  return n > 0 && MAX_POW3 % n === 0;
}
```

## 4. Explicación línea por línea

1. **Línea 1:** firma. Recibe `n` y devuelve un booleano.
2. **Línea 2:** constante `3¹⁹ = 1 162 261 467`, la mayor potencia de 3 que cabe en int32. Es el único candidato posible como múltiplo.
3. **Línea 3:** `n > 0` descarta 0 y negativos. `MAX_POW3 % n === 0` comprueba que `n` divide a `3¹⁹`, lo que equivale a ser una potencia de 3.
4. **Línea 4:** cierra la función.

## 5. Paso a paso con `n = 27`

- `n > 0` → `27 > 0` → `true`.
- `MAX_POW3 % 27` → `3¹⁹ / 3³ = 3¹⁶` es exacto → resto `0`.
- Resultado: `true`.

Contraejemplo rápido con `n = 6`: `6 > 0`, pero `1 162 261 467` es impar, así que `% 6` no da 0 → `false`.

## 6. Complejidad

- **Tiempo:** O(1).
- **Espacio:** O(1).
