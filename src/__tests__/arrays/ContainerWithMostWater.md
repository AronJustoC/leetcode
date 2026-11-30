# 1.6.23. Container With Most Water (LeetCode #11)

## 1. Planteamiento y premisa

Dado `height` (n alturas), las líneas verticales en `(i, 0)` y `(i, height[i])` forman, junto con el eje x, contenedores. Hay que elegir dos líneas para maximizar el área `min(altura_i, altura_j) * (j - i)`. No se puede inclinar el contenedor.

Restricciones: `2 <= n <= 10^5`, `0 <= height[i] <= 10^4`.

Nota: `solution.ts` es un stub (`throw new Error('Not implemented')`). No se modificó. El código de abajo es la referencia.

## 2. Enfoque

Dos punteros en los extremos. El ancho es máximo al inicio. Al mover un puntero se pierde ancho, así que solo tiene sentido mover el de menor altura: la altura del contenedor está limitada por el más bajo, y mantenerlo no puede mejorar el área con un ancho menor. Mover el más alto nunca mejora el resultado. Probar cada par sería O(n²).

## 3. Código de referencia

```ts
export function maxArea(height: number[]): number {
  let l = 0;
  let r = height.length - 1;
  let best = 0;
  while (l < r) {
    const h = Math.min(height[l], height[r]);
    best = Math.max(best, h * (r - l));
    if (height[l] < height[r]) {
      l++;
    } else {
      r--;
    }
  }
  return best;
}
```

## 4. Explicación línea por línea

1. Línea 1: firma; devuelve el área máxima.
2. Línea 2: `l` apunta a la primera línea.
3. Línea 3: `r` apunta a la última línea.
4. Línea 4: mejor área encontrada hasta ahora.
5. Línea 5: mientras los punteros no se crucen.
6. Línea 6: la altura efectiva es la del más bajo de los dos.
7. Línea 7: área = altura efectiva * ancho actual; se guarda si mejora.
8. Línea 8: si la izquierda es más baja...
9. Línea 9: ...se mueve `l` (buscar una línea más alta a la derecha).
10. Línea 10: si la derecha es igual o más baja...
11. Línea 11: ...se mueve `r`. Con alturas iguales se mueve cualquiera.
12. Línea 12: cierra el `if`/`else`.
13. Línea 13: cierra el `while`.
14. Línea 14: devuelve el mejor área.
15. Línea 15: cierra la función.

## 5. Paso a paso con ejemplo

Entrada: `height = [1,8,6,2,5,4,8,3,7]` (salida esperada `49`).

| Paso | `l` (altura) | `r` (altura) | `h = min` | Área `h*(r-l)` | `best` | Movimiento |
|------|--------------|--------------|-----------|----------------|--------|------------|
| 1 | 0 (1) | 8 (7) | 1 | 8 | 8 | `l++` |
| 2 | 1 (8) | 8 (7) | 7 | 49 | 49 | `r--` |
| 3 | 1 (8) | 7 (3) | 3 | 18 | 49 | `r--` |
| 4 | 1 (8) | 6 (8) | 8 | 40 | 49 | `r--` |
| 5 | 1 (8) | 5 (4) | 4 | 16 | 49 | `r--` |
| 6 | 1 (8) | 4 (5) | 5 | 15 | 49 | `r--` |
| 7 | 1 (8) | 3 (2) | 2 | 4 | 49 | `r--` |
| 8 | 1 (8) | 2 (6) | 6 | 6 | 49 | `r--`, `r=1` cruza `l` |

Fin: `l = r`. Resultado: `49`.

## 6. Complejidad

- Tiempo: O(n), cada paso mueve un puntero.
- Espacio: O(1).
