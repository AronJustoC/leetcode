# 1.9.15. Max Points on a Line (LeetCode #149)

> `solution.ts` es un stub (`Not implemented`). No se modificó; el código de referencia está en la sección 3.

## 1. Planteamiento y premisa

Dado un arreglo de puntos únicos `[x, y]` (1 ≤ n ≤ 300, coordenadas entre −10⁴ y 10⁴), devuelve cuántos puntos como máximo están sobre una misma recta.

Dos puntos siempre definen una recta, así que cualquier recta con al menos 2 puntos se puede identificar por su pendiente desde un punto de referencia.

## 2. Enfoque

Para cada punto `i`, se agrupan los demás puntos `j > i` por la dirección de la recta `i → j`. Se normaliza la dirección `(dx, dy)` dividiendo entre `gcd(|dx|, |dy|)` para que `(2,4)` y `(1,2)` sean la misma clave. Se fija el signo para que `(−1,1)` y `(1,−1)` también coincidan.

Si `c` puntos `j` comparten la dirección desde `i`, entonces esos `c + 1` puntos (incluido `i`) están en una recta. El máximo entre todos los `i` es la respuesta.

Los puntos son únicos por restricción, así que `gcd(0, 0)` no ocurre.

## 3. Código de referencia

```ts
export function maxPoints(points: number[][]): number {
  const n = points.length;
  if (n <= 2) return n;
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  let best = 0;
  for (let i = 0; i < n; i++) {
    const slopes = new Map<string, number>();
    let maxFromI = 0;
    for (let j = i + 1; j < n; j++) {
      let dx = points[j][0] - points[i][0];
      let dy = points[j][1] - points[i][1];
      const g = gcd(Math.abs(dx), Math.abs(dy));
      dx /= g;
      dy /= g;
      if (dx < 0 || (dx === 0 && dy < 0)) {
        dx = -dx;
        dy = -dy;
      }
      const key = `${dx},${dy}`;
      const count = (slopes.get(key) ?? 0) + 1;
      slopes.set(key, count);
      maxFromI = Math.max(maxFromI, count);
    }
    best = Math.max(best, maxFromI + 1);
  }
  return best;
}
```

## 4. Explicación línea por línea

1. **Línea 1:** firma. Recibe el arreglo de puntos y devuelve el máximo.
2. **Línea 2:** número de puntos.
3. **Línea 3:** con 0, 1 o 2 puntos, todos están en una recta; se devuelve `n`.
4. **Línea 4:** máximo común divisor por Euclides, para normalizar direcciones.
5. **Línea 5:** mejor resultado encontrado hasta ahora.
6. **Línea 6:** cada `i` es el punto de referencia de una familia de rectas.
7. **Línea 7:** mapa de dirección normalizada → cantidad de puntos `j` en esa dirección desde `i`.
8. **Línea 8:** máximo de puntos `j` en una misma dirección desde `i`.
9. **Línea 9:** recorre los puntos posteriores a `i` (los anteriores ya formaron sus rectas).
10. **Línea 10:** diferencia en x respecto a `i`.
11. **Línea 11:** diferencia en y respecto a `i`.
12. **Línea 12:** divisor común de la dirección.
13. **Línea 13:** divide ambos componentes por el gcd, para normalizar.
14. **Línea 14:** igual para `dy`.
15. **Línea 15:** fija el signo: dirección con `dx > 0`, o `dx = 0` con `dy > 0`.
16. **Línea 16:** invierte el vector.
17. **Línea 17:** invierte el vector.
18. **Línea 18:** cierra el `if`.
19. **Línea 19:** clave de texto para el mapa.
20. **Línea 20:** incrementa el conteo de esa dirección.
21. **Línea 21:** guarda el conteo.
22. **Línea 22:** actualiza el máximo para este `i`.
23. **Línea 23:** cierra el bucle de `j`.
24. **Línea 24:** `+ 1` cuenta al propio punto `i`.
25. **Línea 25:** cierra el bucle de `i`.
26. **Línea 26:** devuelve la mejor recta encontrada.
27. **Línea 27:** cierra la función.

## 5. Paso a paso con `points = [[1,1],[3,2],[5,3],[4,1],[2,3],[1,4]]`

Para `i = 0` (punto `(1,1)`):

| `j` | Punto | `(dx, dy)` | Gcd | Normalizado | `slopes` | `maxFromI` |
|---|---|---|---|---|---|---|
| 1 | (3,2) | (2,1) | 1 | (2,1) | `{"2,1":1}` | 1 |
| 2 | (5,3) | (4,2) | 2 | (2,1) | `{"2,1":2}` | 2 |
| 3 | (4,1) | (3,0) | 3 | (1,0) | `{"2,1":2,"1,0":1}` | 2 |
| 4 | (2,3) | (1,2) | 1 | (1,2) | `+ "1,2":1` | 2 |
| 5 | (1,4) | (0,3) | 3 | (0,1) | `+ "0,1":1` | 2 |

`best = max(0, 2 + 1) = 3`.

Para `i = 1` (punto `(3,2)`):

| `j` | Punto | `(dx, dy)` | Normalizado | Conteo de la clave |
|---|---|---|---|---|
| 2 | (5,3) | (2,1) | (2,1) | 1 |
| 3 | (4,1) | (1,−1) | (1,−1) | 1 |
| 4 | (2,3) | (−1,1) → se invierte | (1,−1) | 2 |
| 5 | (1,4) | (−2,2) → gcd 2 → (−1,1) → se invierte | (1,−1) | 3 |

`maxFromI = 3`, `best = max(3, 3 + 1) = 4`.

Resultado: `4`, que coincide con el ejemplo. La recta ganadora es `x + y = 5` con los puntos `(3,2)`, `(4,1)`, `(2,3)` y `(1,4)`. Se detecta desde `i = 1`, porque sus tres compañeros caen en la misma dirección normalizada `(1,−1)`.

## 6. Complejidad

- **Tiempo:** O(n² · log C), donde C es el rango de coordenadas (el `gcd` cuesta O(log C)). El README indica O(n²), que omite el factor del `gcd`.
- **Espacio:** O(n) para el mapa de pendientes por cada `i`.
