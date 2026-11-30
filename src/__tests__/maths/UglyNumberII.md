# 1.9.22. Ugly Number II (LeetCode #264)

> `solution.ts` es un stub (`Not implemented`); el código de referencia está abajo.

## 1. Planteamiento y premisa

Un número feo tiene como únicos factores primos 2, 3 y 5. Dado `n` (1 <= n <= 1690), devuelve el n-ésimo número feo.

Secuencia de los primeros 10: `1, 2, 3, 4, 5, 6, 8, 9, 10, 12`. Para `n = 10` la respuesta es `12`.

## 2. Enfoque

Programación dinámica con tres punteros. Cada número feo nuevo es `ugly[i] · 2`, `ugly[j] · 3` o `ugly[k] · 5` para algún índice ya calculado. Los punteros `i2`, `i3`, `i5` apuntan al primer valor que todavía no se ha multiplicado por 2, 3 o 5.

En cada paso se toma el mínimo de los tres candidatos. Si el mínimo coincide con un candidato, ese puntero avanza. Así se generan los uglies en orden, sin duplicados y sin revisar enteros que no sean feos.

## 3. Código de referencia

```ts
export function nthUglyNumber(n: number): number {
  const ugly = new Array<number>(n);
  ugly[0] = 1;
  let i2 = 0, i3 = 0, i5 = 0;
  for (let k = 1; k < n; k++) {
    const next = Math.min(ugly[i2] * 2, ugly[i3] * 3, ugly[i5] * 5);
    ugly[k] = next;
    if (next === ugly[i2] * 2) i2++;
    if (next === ugly[i3] * 3) i3++;
    if (next === ugly[i5] * 5) i5++;
  }
  return ugly[n - 1];
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Recibe `n` y devuelve el n-ésimo feo.
2. **Línea 2**: reserva el arreglo `ugly` de tamaño `n`, que guarda la secuencia en orden.
3. **Línea 3**: el primer feo es `1`.
4. **Línea 4**: punteros `i2`, `i3`, `i5`, todos en `0`. Cada uno indica el próximo elemento de `ugly` que hay que multiplicar por su primo.
5. **Línea 5**: genera los feos `ugly[1]` a `ugly[n-1]`.
6. **Línea 6**: el siguiente feo es el mínimo de los tres candidatos: `ugly[i2]·2`, `ugly[i3]·3` y `ugly[i5]·5`.
7. **Línea 7**: guarda ese mínimo en la posición `k`.
8. **Línea 8**: si el candidato por 2 fue el elegido, avanza `i2`. Así ese candidato no se repite.
9. **Línea 9**: lo mismo para el factor 3.
10. **Línea 10**: lo mismo para el factor 5. Si varios candidatos empatan (p. ej. `2·3 = 3·2`), todos avanzan, lo que evita duplicados.
11. **Línea 11**: cierre del `for`.
12. **Línea 12**: devuelve el elemento `n` en orden, que está en el índice `n - 1`.
13. **Línea 13**: cierre de la función.

## 5. Paso a paso con ejemplo

`n = 10`. Estado inicial: `ugly = [1]`, punteros `(i2, i3, i5) = (0, 0, 0)`.

| k | Candidatos (2·u[i2], 3·u[i3], 5·u[i5]) | next | Punteros tras avanzar | ugly |
|---|----------------------------------------|------|-----------------------|------|
| 1 | 2, 3, 5 | 2 | (1, 0, 0) | [1, 2] |
| 2 | 4, 3, 5 | 3 | (1, 1, 0) | [1, 2, 3] |
| 3 | 4, 6, 5 | 4 | (2, 1, 0) | [1, 2, 3, 4] |
| 4 | 6, 6, 5 | 5 | (2, 1, 1) | [1, 2, 3, 4, 5] |
| 5 | 6, 6, 10 | 6 | (3, 2, 1) | [..., 6] |
| 6 | 8, 9, 10 | 8 | (4, 2, 1) | [..., 8] |
| 7 | 10, 9, 10 | 9 | (4, 3, 1) | [..., 9] |
| 8 | 10, 12, 10 | 10 | (5, 3, 2) | [..., 10] |
| 9 | 12, 12, 15 | 12 | (6, 4, 2) | [1, 2, 3, 4, 5, 6, 8, 9, 10, 12] |

Al terminar, `ugly[9] = 12` → devuelve `12`.

Notas del paso 8: `next = 10` coincide con `ugly[i2]·2` y con `ugly[i5]·5`, así que ambos punteros avanzan.

## 6. Complejidad

- Tiempo: O(n). Un bucle de `n` iteraciones con operaciones constantes.
- Espacio: O(n) por el arreglo `ugly`.
