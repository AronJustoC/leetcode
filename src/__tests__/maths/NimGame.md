# 1.9.28. Nim Game (LeetCode #292)

> `solution.ts` es un stub (`Not implemented`); el código de referencia está abajo.

## 1. Planteamiento y premisa

Hay `n` piedras. Turnos alternos, tú empiezas. En cada turno se retiran de 1 a 3 piedras. Gana quien retira la última.

Devuelve `true` si puedes ganar con juego óptimo de ambos (1 <= n <= 2^31 - 1).

Ejemplos: `n = 4 → false`, `n = 1 → true`, `n = 2 → true`.

## 2. Enfoque

Una posición con `n` piedras es perdedora si todas las jugadas (retirar 1, 2 o 3) dejan al rival en una posición ganadora.

Si `n` es múltiplo de 4, cualquier jugada `x` (1..3) deja `n - x` piedras, y el rival responde con `4 - x` para dejar otra vez un múltiplo de 4. Así que el rival siempre puede devolverte una posición perdedora. Por eso `n % 4 == 0` es perdedora.

Si `n % 4 != 0`, basta con retirar `n % 4` piedras para dejar un múltiplo de 4 al rival, y ganas.

## 3. Código de referencia

```ts
export function canWinNim(n: number): boolean {
  return n % 4 !== 0;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Recibe `n` y devuelve si el primer jugador gana.
2. **Línea 2**: `n % 4 !== 0` es `true` cuando `n` no es múltiplo de 4, que es la posición ganadora. Si es múltiplo de 4, es perdedora y devuelve `false`.
3. **Línea 3**: cierre de la función.

## 5. Paso a paso con ejemplo

**`n = 4`**: `4 % 4 = 0` → `false`.
- Retiras 1 → quedan 3 → el rival retira 3 y gana.
- Retiras 2 → quedan 2 → el rival retira 2 y gana.
- Retiras 3 → quedan 1 → el rival retira 1 y gana.
Todas pierden.

**`n = 5`**: `5 % 4 = 1` → `true`.
- Retiras 1 → quedan 4 (perdedora para el rival) → ganas.

**`n = 7`**: `7 % 4 = 3` → `true`.
- Retiras 3 → quedan 4 (perdedora para el rival) → ganas.

## 6. Complejidad

- Tiempo: O(1).
- Espacio: O(1).
