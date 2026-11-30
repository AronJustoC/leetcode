# 1.9.20. Add Digits (LeetCode #258)

> `solution.ts` es un stub (`Not implemented`); el código de referencia está abajo.

## 1. Planteamiento y premisa

Dado `num` (0 <= num <= 2^31 - 1), suma sus dígitos repetidamente hasta que quede un solo dígito y devuélvelo.

Ejemplo: `38 → 3+8=11 → 1+1=2`, resultado `2`.

Follow-up: resolverlo en O(1), sin bucles ni recursión.

## 2. Enfoque

Raíz digital. Un número cumple `num ≡ suma de dígitos (mod 9)`, así que la raíz digital es el residuo mod 9, con la excepción de que un número positivo nunca devuelve 0 (los múltiplos de 9 dan 9). La fórmula `1 + (num - 1) % 9` cubre ambos casos. Solo `0` se trata aparte.

## 3. Código de referencia

```ts
export function addDigits(num: number): number {
  if (num === 0) return 0;
  return 1 + ((num - 1) % 9);
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Recibe `num` y devuelve un `number`.
2. **Línea 2**: si `num` es `0`, la raíz digital es `0`. Es el único caso que la fórmula de la línea 3 no cubre.
3. **Línea 3**: para `num > 0`, `(num - 1) % 9` está en `[0, 8]`, así que `1 + ...` está en `[1, 9]`. Cuando `num` es múltiplo de 9 (9, 18, 27...), `(num-1) % 9 = 8` y el resultado es `9`, lo correcto según el enunciado.
4. **Línea 4**: cierre de la función.

## 5. Paso a paso con ejemplo

`num = 38`:

| Paso | Condición (línea 2) | Cálculo (línea 3) | Resultado |
|------|---------------------|-------------------|-----------|
| 1 | `38 === 0` → falso, no entra | | |
| 2 | | `(38 - 1) % 9 = 37 % 9 = 1` | `1 + 1 = 2` |

Devuelve `2`. Otros casos rápidos:
- `num = 0` → línea 2 entra → `0`.
- `num = 9` → `(9 - 1) % 9 = 8` → `9` (no `0`).

## 6. Complejidad

- Tiempo: O(1).
- Espacio: O(1).
