# 1.9.21. Ugly Number (LeetCode #263)

> `solution.ts` es un stub (`Not implemented`); el código de referencia está abajo.

## 1. Planteamiento y premisa

Un número feo es un entero positivo cuyos únicos factores primos son 2, 3 y 5. El `1` es feo (no tiene factores primos).

Dado `n` (-2^31 <= n <= 2^31 - 1), devuelve `true` si es feo.

Ejemplos: `6 → true` (2·3), `14 → false` (incluye el 7).

## 2. Enfoque

Eliminar todos los factores 2, 3 y 5 dividiendo mientras sea posible. Si al final queda `1`, todos los factores eran 2, 3 o 5. Si queda otro valor, tenía un factor primo distinto. Los valores `n <= 0` son falsos desde el principio.

## 3. Código de referencia

```ts
export function isUgly(n: number): boolean {
  if (n <= 0) return false;
  for (const p of [2, 3, 5]) {
    while (n % p === 0) n /= p;
  }
  return n === 1;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Recibe `n` y devuelve un booleano.
2. **Línea 2**: `0` y los negativos no son enteros positivos, así que no pueden ser feos.
3. **Línea 3**: recorre los primos permitidos `2`, `3` y `5`.
4. **Línea 4**: mientras `p` divida a `n`, lo divide. Al salir del `while`, `n` ya no tiene el factor `p`.
5. **Línea 5**: cierre del `for`.
6. **Línea 6**: si al quitar todos los 2, 3 y 5 queda `1`, el número era feo. Si queda cualquier otro valor, tiene un factor primo distinto de 2, 3 y 5.
7. **Línea 7**: cierre de la función.

## 5. Paso a paso con ejemplo

`n = 14`:

| Paso | p | Estado de `n` | Acción |
|------|---|---------------|--------|
| 1 | 2 | 14 | `14 % 2 = 0` → `n = 7`; `7 % 2 ≠ 0`, sale del `while` |
| 2 | 3 | 7 | `7 % 3 ≠ 0`, no cambia |
| 3 | 5 | 7 | `7 % 5 ≠ 0`, no cambia |
| 4 | fin | 7 | línea 6: `7 === 1` → `false` |

Otro caso: `n = 6`. Con `p=2` queda `3`; con `p=3` queda `1`; con `p=5` no cambia; `1 === 1` → `true`.

## 6. Complejidad

- Tiempo: O(log n). Cada división quita al menos un factor 2, 3 o 5, así que hay como mucho ~log₂(n) divisiones en total.
- Espacio: O(1).
