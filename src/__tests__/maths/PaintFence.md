# 1.9.26. Paint Fence (LeetCode #276)

> `solution.ts` es un stub (`Not implemented`); el código de referencia está abajo.

## 1. Planteamiento y premisa

Cerca de `n` postes y `k` colores. Cada poste lleva exactamente un color y no puede haber tres o más postes consecutivos del mismo color.

Devuelve el número de formas de pintar la cerca (1 <= n <= 50, 1 <= k <= 10^5).

Ejemplos: `(n=3, k=2) → 6`, `(n=1, k=1) → 1`, `(n=7, k=2) → 42`.

## 2. Enfoque

Programación dinámica con dos estados según cómo termina la cerca hasta el poste actual:
- `same`: los dos últimos postes tienen el mismo color.
- `diff`: los dos últimos postes tienen colores distintos.

Transiciones al pintar un poste nuevo:
- Desde `diff`: el nuevo puede ser igual al último (1 opción) → `same`. Puede ser distinto (`k - 1` opciones) → `diff`.
- Desde `same`: el nuevo debe ser distinto (`k - 1` opciones), porque repetir sería el tercero seguido → `diff`.

Por eso `newSame = diff` y `newDiff = (same + diff) · (k - 1)`.

## 3. Código de referencia

```ts
export function numWays(n: number, k: number): number {
  if (n === 0) return 0;
  if (n === 1) return k;
  let same = k;
  let diff = k * (k - 1);
  for (let i = 3; i <= n; i++) {
    const newSame = diff;
    const newDiff = (same + diff) * (k - 1);
    same = newSame;
    diff = newDiff;
  }
  return same + diff;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Recibe `n` (postes) y `k` (colores), devuelve el número de formas.
2. **Línea 2**: guarda defensiva. Con `n = 0` no hay nada que pintar. El enunciado fija `n >= 1`, así que esta línea no se alcanza en casos válidos.
3. **Línea 3**: con un solo poste hay `k` formas.
4. **Línea 4**: estado tras 2 postes. `same = k`: el segundo poste repite el color del primero (`k` maneras de elegir el primero y repetir). Es la base de la transición.
5. **Línea 5**: `diff = k·(k-1)`: el segundo poste es distinto del primero.
6. **Línea 6**: avanza poste a poste desde el tercero hasta `n`.
7. **Línea 7**: un poste nuevo que repite el color del anterior solo puede venir de un estado `diff` (1 opción) → nuevo `same`.
8. **Línea 8**: un poste nuevo distinto del anterior sale de cualquier estado (`same + diff`) con `k - 1` colores → nuevo `diff`.
9. **Línea 9**: actualiza `same` con el valor nuevo.
10. **Línea 10**: actualiza `diff` con el valor nuevo.
11. **Línea 11**: cierre del `for`.
12. **Línea 12**: el total es la suma de los dos estados.
13. **Línea 13**: cierre de la función.

## 5. Paso a paso con ejemplo

`n = 3`, `k = 2`. Estado inicial tras 2 postes: `same = 2`, `diff = 2·1 = 2`.

| Poste | Estado (same, diff) | Cálculo |
|-------|---------------------|---------|
| 2 | (2, 2) | inicial |
| 3 | (2, 4) | `newSame = diff = 2`; `newDiff = (same + diff)·(k-1) = (2+2)·1 = 4` |

Total: `same + diff = 2 + 4 = 6` → devuelve `6`.

Para `n = 7`, `k = 2`, la evolución de `(same, diff)` es: (2,2) → (2,4) → (4,6) → (6,10) → (10,16) → (16,26). Total: `16 + 26 = 42`.

Caso borde: con `k = 1` y `n >= 3`, `diff = 0` y `same` se anula en el primer paso, así que el resultado es `0` (no se puede pintar tres postes seguidos con un solo color).

## 6. Complejidad

- Tiempo: O(n). Un bucle de `n` iteraciones con operaciones constantes.
- Espacio: O(1). Solo se guardan dos estados.
