# 1.9.11. Count Primes (LeetCode #204)

> `solution.ts` es un stub (`Not implemented`). No se modificó; el código de referencia está en la sección 3.

## 1. Planteamiento y premisa

Dado `n` (0 ≤ n ≤ 5·10⁶), devuelve cuántos primos hay estrictamente menores que `n`.

Contar primos uno por uno con prueba de divisibilidad es demasiado lento para este rango. Hace falta una forma de descartar compuestos en bloque.

## 2. Enfoque

Criba de Eratóstenes. Se recorre `i` desde 2. Si `i` no está marcado como compuesto, es primo: se cuenta y se marcan sus múltiplos como compuestos.

Los múltiplos empiezan en `i·i` porque cualquier `k·i` con `k < i` ya fue marcado por un primo menor que `k`. Así cada compuesto se marca, en promedio, pocas veces.

## 3. Código de referencia

```ts
export function countPrimes(n: number): number {
  const composite = new Uint8Array(n);
  let count = 0;
  for (let i = 2; i < n; i++) {
    if (composite[i]) continue;
    count++;
    for (let j = i * i; j < n; j += i) {
      composite[j] = 1;
    }
  }
  return count;
}
```

## 4. Explicación línea por línea

1. **Línea 1:** firma. Recibe `n` y devuelve la cantidad de primos menores que `n`.
2. **Línea 2:** arreglo de `n` bytes; `composite[k] = 1` significa que `k` es compuesto. Para `n = 0` o `1` queda vacío y el bucle no corre.
3. **Línea 3:** contador de primos encontrados.
4. **Línea 4:** recorre candidatos desde 2 hasta `n − 1`.
5. **Línea 5:** si `i` ya fue marcado, es compuesto y se salta.
6. **Línea 6:** `i` no está marcado, así que es primo.
7. **Línea 7:** marca múltiplos de `i` empezando en `i·i`.
8. **Línea 8:** `j` salta de `i` en `i`.
9. **Línea 9:** marca `j` como compuesto.
10. **Línea 10:** cierra el bucle interno.
11. **Línea 11:** cierra el bucle externo.
12. **Línea 12:** devuelve el conteo.
13. **Línea 13:** cierra la función.

## 5. Paso a paso con `n = 10`

Estado inicial: `composite = [0,0,0,0,0,0,0,0,0,0]`, `count = 0`.

| `i` | ¿Marcado? | Acción | `count` | Marcados nuevos (`j`) |
|---|---|---|---|---|
| 2 | No | primo; marca desde 4 | 1 | 4, 6, 8 |
| 3 | No | primo; marca desde 9 | 2 | 9 |
| 4 | Sí | salta | 2 | — |
| 5 | No | primo; 25 ≥ 10, no marca nada | 3 | — |
| 6 | Sí | salta | 3 | — |
| 7 | No | primo; 49 ≥ 10 | 4 | — |
| 8, 9 | Sí | salta | 4 | — |

Resultado: `4` (2, 3, 5, 7).

## 6. Complejidad

- **Tiempo:** O(n log log n). Cada compuesto se marca una vez por cada primo menor que su factor primo mínimo, y la suma de `n/p` sobre primos `p ≤ √n` es O(n log log n).
- **Espacio:** O(n). Un byte por número hasta `n`.
