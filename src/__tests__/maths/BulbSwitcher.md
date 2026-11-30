# 1.9.27. Bulb Switcher (LeetCode #319)

> `solution.ts` es un stub (`Not implemented`); el código de referencia está abajo.

## 1. Planteamiento y premisa

Hay `n` bombillas apagadas. En la ronda `i` (de 1 a `n`) se cambia el estado de cada `i`-ésima bombilla: la bombilla `j` se alterna en las rondas `i` que dividen a `j`.

Devuelve cuántas bombillas quedan encendidas al final (0 <= n <= 10^9).

Ejemplos: `n = 3 → 1`, `n = 0 → 0`, `n = 1 → 1`.

## 2. Enfoque

La bombilla `j` se alterna una vez por cada divisor de `j`. Empieza apagada, así que queda encendida solo si el número de divisores es impar.

Los divisores vienen en pares `(d, j/d)`, salvo cuando `d = j/d`, es decir, cuando `j` es un cuadrado perfecto. Solo los cuadrados tienen un número impar de divisores.

Por tanto, las bombillas encendidas son las posiciones `1, 4, 9, ...` hasta `n`. Su cantidad es `floor(sqrt(n))`.

## 3. Código de referencia

```ts
export function bulbSwitch(n: number): number {
  return Math.floor(Math.sqrt(n));
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Recibe `n` y devuelve el número de bombillas encendidas.
2. **Línea 2**: cuenta los cuadrados perfectos `1², 2², ..., r²` que son `<= n`. Esa cuenta es `r = floor(sqrt(n))`.
3. **Línea 3**: cierre de la función.

Sobre la precisión: para `n <= 10^9`, `Math.sqrt` en doble precisión da la raíz exacta en los cuadrados perfectos y no redondea un no cuadrado hacia un entero, porque la distancia entre `n` y el cuadrado más cercano es mucho mayor que el error de redondeo.

## 5. Paso a paso con ejemplo

`n = 3`. Estado inicial: `[apagada, apagada, apagada]`.

| Ronda | Bombillas que cambian | Estado |
|-------|-----------------------|--------|
| 1 | 1, 2, 3 | [on, on, on] |
| 2 | 2 | [on, off, on] |
| 3 | 3 | [on, off, off] |

Bombillas encendidas: solo la 1.

Con la fórmula: `sqrt(3) ≈ 1.73` → `floor = 1` → devuelve `1`.

Otro caso: `n = 10`. `sqrt(10) ≈ 3.16` → `3`. Encendidas: `1, 4, 9`. Coincide con el conteo directo.

## 6. Complejidad

- Tiempo: O(1). Una raíz cuadrada.
- Espacio: O(1).
