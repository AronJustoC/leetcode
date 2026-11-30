# 1.9.23. Super Ugly Number (LeetCode #313)

> `solution.ts` es un stub (`Not implemented`); el código de referencia está abajo.

## 1. Planteamiento y premisa

Un super número feo es un entero positivo cuyos factores primos están todos en el arreglo `primes` (primos únicos y ordenados).

Dado `n` (1 <= n <= 10^5) y `primes` (1 <= length <= 100), devuelve el n-ésimo super número feo.

Ejemplo: `n = 12`, `primes = [2, 7, 13, 19]` → `32`. La secuencia de 12 términos es `1, 2, 4, 7, 8, 13, 14, 16, 19, 26, 28, 32`.

## 2. Enfoque

Es la misma idea que Ugly Number II, generalizada a k primos: un puntero por primo. Cada paso calcula el candidato `ugly[idx[j]] · primes[j]` para cada primo y toma el mínimo. Todos los punteros cuyo candidato coincide con el mínimo avanzan, para no repetir valores.

## 3. Código de referencia

```ts
export function nthSuperUglyNumber(n: number, primes: number[]): number {
  const ugly = new Array<number>(n);
  ugly[0] = 1;
  const idx = new Array<number>(primes.length).fill(0);
  for (let k = 1; k < n; k++) {
    let next = Infinity;
    for (let j = 0; j < primes.length; j++) {
      next = Math.min(next, ugly[idx[j]] * primes[j]);
    }
    ugly[k] = next;
    for (let j = 0; j < primes.length; j++) {
      if (ugly[idx[j]] * primes[j] === next) idx[j]++;
    }
  }
  return ugly[n - 1];
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Recibe `n` y el arreglo `primes`.
2. **Línea 2**: reserva el arreglo `ugly` de tamaño `n`.
3. **Línea 3**: el primer super feo es `1`.
4. **Línea 4**: `idx[j]` es el puntero del primo `primes[j]`. Empieza en `0` para todos.
5. **Línea 5**: genera `ugly[1]` a `ugly[n-1]`.
6. **Línea 6**: inicializa `next` en `Infinity` para que el primer `min` sea correcto.
7. **Línea 7**: recorre los `k` primos.
8. **Línea 8**: candidato del primo `j`: el valor de `ugly[idx[j]]` multiplicado por `primes[j]`. Se queda con el mínimo.
9. **Línea 9**: cierre del `for` de candidatos.
10. **Línea 10**: guarda el mínimo como siguiente super feo.
11. **Línea 11**: recorre los primos otra vez para avanzar punteros.
12. **Línea 12**: si el candidato del primo `j` es igual al mínimo, avanza `idx[j]`. Varios primos pueden avanzar a la vez si empatan.
13. **Línea 13**: cierre del `for` de avance.
14. **Línea 14**: cierre del `for` principal.
15. **Línea 15**: devuelve el elemento `n` en orden, en el índice `n - 1`.
16. **Línea 16**: cierre de la función.

## 5. Paso a paso con ejemplo

`n = 12`, `primes = [2, 7, 13, 19]`. Inicial: `ugly = [1]`, `idx = [0, 0, 0, 0]`.

| k | Candidatos `[2·, 7·, 13·, 19·]` | next | idx tras avanzar | ugly[k] |
|---|------------------------------|------|------------------|---------|
| 1 | [2, 7, 13, 19] | 2 | [1, 0, 0, 0] | 2 |
| 2 | [4, 7, 13, 19] | 4 | [2, 0, 0, 0] | 4 |
| 3 | [8, 7, 13, 19] | 7 | [2, 1, 0, 0] | 7 |
| 4 | [8, 14, 13, 19] | 8 | [3, 1, 0, 0] | 8 |
| 5 | [14, 14, 13, 19] | 13 | [3, 1, 1, 0] | 13 |
| 6 | [14, 14, 26, 19] | 14 | [4, 2, 1, 0] | 14 |
| 7 | [16, 28, 26, 19] | 16 | [5, 2, 1, 0] | 16 |
| 8 | [26, 28, 26, 19] | 19 | [5, 2, 1, 1] | 19 |
| 9 | [26, 28, 26, 38] | 26 | [6, 2, 2, 1] | 26 |
| 10 | [28, 28, 52, 38] | 28 | [7, 3, 2, 1] | 28 |
| 11 | [32, 49, 52, 38] | 32 | [8, 3, 2, 1] | 32 |

`ugly[11] = 32` → devuelve `32`.

Nota del paso 6: `14` aparece dos veces (`ugly[3]·2` y `ugly[1]·7`). Por eso los punteros de 2 y de 7 avanzan a la vez y no se repite el `14`.

## 6. Complejidad

- Tiempo: O(n·k), con `k = primes.length`. Cada uno de los `n` pasos recorre los `k` primos dos veces.
- Espacio: O(n + k): el arreglo `ugly` y el arreglo `idx`.
