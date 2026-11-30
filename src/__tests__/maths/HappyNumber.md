# 1.9.10. Happy Number (LeetCode #202)

> `solution.ts` es un stub (`Not implemented`). No se modificó; el código de referencia está en la sección 3.

## 1. Planteamiento y premisa

Dado `n` (1 ≤ n ≤ 2³¹ − 1), reemplázalo repetidamente por la suma de los cuadrados de sus dígitos. Si la secuencia llega a 1, `n` es feliz (`true`). Si entra en un ciclo que no contiene 1, devuelve `false`.

No se sabe de antemano si la secuencia terminará, así que hay que detectar el ciclo.

## 2. Enfoque

La secuencia es determinística: cada valor define el siguiente. Por tanto, o llega a 1 o repite valores para siempre. Se aplica la detección de ciclo de Floyd (tortuga y liebre):

- `slow` avanza 1 paso por iteración.
- `fast` avanza 2 pasos por iteración.

Si hay ciclo, dentro de él la distancia entre ambos cambia 1 por paso, así que terminan encontrándose. Si `fast` llega a 1, el número es feliz. No se guarda historial, por lo que el espacio es O(1).

## 3. Código de referencia

```ts
export function isHappy(n: number): boolean {
  const next = (x: number): number => {
    let s = 0;
    while (x > 0) {
      const d = x % 10;
      s += d * d;
      x = Math.floor(x / 10);
    }
    return s;
  };
  let slow = n;
  let fast = next(n);
  while (fast !== 1 && slow !== fast) {
    slow = next(slow);
    fast = next(next(fast));
  }
  return fast === 1;
}
```

## 4. Explicación línea por línea

1. **Línea 1:** firma. Recibe `n` y devuelve un booleano.
2. **Línea 2:** `next` calcula el siguiente valor de la secuencia (suma de cuadrados de dígitos).
3. **Línea 3:** acumulador `s` en 0.
4. **Línea 4:** recorre los dígitos mientras `x > 0`.
5. **Línea 5:** `d` es el último dígito de `x`.
6. **Línea 6:** suma `d²` a `s`.
7. **Línea 7:** elimina el último dígito de `x`.
8. **Línea 8:** cierra el `while` de dígitos.
9. **Línea 9:** devuelve la suma de cuadrados.
10. **Línea 10:** cierra `next`.
11. **Línea 11:** `slow` (tortuga) empieza en `n`.
12. **Línea 12:** `fast` (liebre) empieza en `next(n)`, ya un paso adelante.
13. **Línea 13:** continúa mientras `fast` no sea 1 y no se hayan encontrado.
14. **Línea 14:** la tortuga avanza un paso.
15. **Línea 15:** la liebre avanza dos pasos.
16. **Línea 16:** cierra el `while` principal.
17. **Línea 17:** si salió porque `fast === 1`, es feliz. Si salió por `slow === fast`, hay ciclo y `fast` no es 1, así que devuelve `false`.
18. **Línea 18:** cierra la función.

## 5. Paso a paso con `n = 19`

Estado inicial: `slow = 19`, `fast = next(19) = 82`.

| Iteración | Condición (`fast !== 1 && slow !== fast`) | Acción | Estado tras la iteración |
|---|---|---|---|
| 1 | `82 !== 1` y `19 !== 82` → sigue | `slow = next(19) = 82`; `fast = next(next(82)) = next(68) = 100` | `slow = 82`, `fast = 100` |
| 2 | `100 !== 1` y `82 !== 100` → sigue | `slow = next(82) = 68`; `fast = next(next(100)) = next(1) = 1` | `slow = 68`, `fast = 1` |
| 3 | `fast === 1` → sale | — | — |

Resultado: `fast === 1`, así que devuelve `true`. La secuencia es 19 → 82 → 68 → 100 → 1.

## 6. Complejidad

- **Tiempo:** O(log n). Para cualquier entrada de 32 bits, la suma de cuadrados de dígitos es como máximo 810, así que la secuencia entra pronto en un rango pequeño y acotado.
- **Espacio:** O(1). Solo se guardan `slow` y `fast`.
