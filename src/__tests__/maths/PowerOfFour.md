# 1.9.19. Power of Four (LeetCode #342)

> `solution.ts` es un stub (`Not implemented`). No se modificó; el código de referencia está en la sección 3.

## 1. Planteamiento y premisa

Dado `n` en int32, devuelve `true` si existe `x` tal que `n = 4ˣ`. Follow-up: sin bucles ni recursión.

## 2. Enfoque

Una potencia de 4 es una potencia de 2 cuyo único bit encendido está en una posición par (0, 2, 4, …), porque `4ˣ = 2²ˣ`.

Dos comprobaciones con operaciones de bits:

1. **Es potencia de 2:** `n > 0` y `n & (n − 1) === 0`. Restar 1 invierte el bit menos significativo encendido y los que tiene debajo; el `&` da 0 solo si había un único bit.
2. **Bit en posición par:** `(n & 0x55555555) !== 0`. La máscara `0x55555555` tiene encendidos los bits 0, 2, 4, …, 30. Si el bit de `n` cae en una posición par, el `&` no es 0.

## 3. Código de referencia

```ts
export function isPowerOfFour(n: number): boolean {
  if (n <= 0) return false;
  const isPowerOfTwo = (n & (n - 1)) === 0;
  const bitInEvenPosition = (n & 0x55555555) !== 0;
  return isPowerOfTwo && bitInEvenPosition;
}
```

## 4. Explicación línea por línea

1. **Línea 1:** firma. Recibe `n` y devuelve un booleano.
2. **Línea 2:** 0 y negativos no son potencias de 4. Se descartan antes de las operaciones de bits.
3. **Línea 3:** `n & (n − 1)` es 0 solo si `n` tiene un único bit encendido (potencia de 2).
4. **Línea 4:** `n & 0x55555555` conserva solo los bits en posiciones pares; distinto de 0 indica que el único bit está en posición par.
5. **Línea 5:** ambas condiciones deben cumplirse.
6. **Línea 6:** cierra la función.

## 5. Paso a paso con `n = 16` y `n = 8`

**`n = 16`** (binario `10000`, bit 4):

| Paso | Operación | Resultado |
|---|---|---|
| 1 | `16 <= 0`? | No, sigue |
| 2 | `16 & 15` = `10000 & 01111` | `0` → es potencia de 2 (`true`) |
| 3 | `16 & 0x55555555` → el bit 4 está en la máscara | `16` ≠ 0 → `true` |
| 4 | `true && true` | `true` |

**`n = 8`** (binario `1000`, bit 3):

| Paso | Operación | Resultado |
|---|---|---|
| 1 | `8 <= 0`? | No, sigue |
| 2 | `8 & 7` = `1000 & 0111` | `0` → potencia de 2 (`true`) |
| 3 | `8 & 0x55555555` → el bit 3 no está en la máscara | `0` → `false` |
| 4 | `true && false` | `false` |

Resultado: `16` → `true`, `8` → `false` (8 = 2³, no es potencia de 4).

## 6. Complejidad

- **Tiempo:** O(1).
- **Espacio:** O(1).
