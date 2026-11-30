# 1.6.25. Trapping Rain Water

> `solution.ts` es un stub (`Not implemented`). El código de referencia está en este archivo; el stub no se modificó.

## 1. Planteamiento y premisa

Dado `height` (n enteros no negativos, ancho de cada barra = 1), calcula cuántas unidades de agua quedan atrapadas tras llover.

Restricciones: `1 <= n <= 2 * 10^4`, `0 <= height[i] <= 10^5`.

## 2. Enfoque

El agua sobre la columna `i` es `min(maxIzq[i], maxDer[i]) - height[i]` (si es positiva). Calcular ambos máximos por columna da O(n) espacio; con dos punteros se obtiene O(1).

Idea clave: se avanza siempre por el lado de **menor altura**. Si `height[left] < height[right]`, existe una barra a la derecha de altura `>= height[right] > height[left]`, así que el nivel del agua en `left` depende sólo de `maxLeft`. Lo mismo al revés. Por eso no hace falta conocer el máximo del otro lado exacto, basta que sea mayor.

## 3. Código de referencia

```ts
export function trap(height: number[]): number {
  let left = 0;
  let right = height.length - 1;
  let maxLeft = 0;
  let maxRight = 0;
  let water = 0;
  while (left < right) {
    if (height[left] < height[right]) {
      if (height[left] >= maxLeft) maxLeft = height[left];
      else water += maxLeft - height[left];
      left++;
    } else {
      if (height[right] >= maxRight) maxRight = height[right];
      else water += maxRight - height[right];
      right--;
    }
  }
  return water;
}
```

## 4. Explicación línea por línea

1. **L1**: firma; recibe las alturas y devuelve el total de agua.
2. **L2**: puntero izquierdo en el primer índice.
3. **L3**: puntero derecho en el último índice.
4. **L4**: mayor altura vista hasta ahora desde la izquierda.
5. **L5**: mayor altura vista hasta ahora desde la derecha.
6. **L6**: acumulador del agua atrapada.
7. **L7**: se itera mientras los punteros no se crucen.
8. **L8**: si el lado izquierdo es el más bajo, es el limitante.
9. **L9**: si la barra izquierda es un nuevo máximo, actualiza `maxLeft` (no retiene agua).
10. **L10**: si no, la barra queda bajo `maxLeft`: retiene `maxLeft - height[left]`.
11. **L11**: avanza el puntero izquierdo.
12. **L12**: en otro caso, el lado derecho es el limitante (`height[left] >= height[right]`).
13. **L13**: análogo a L9 con `maxRight`.
14. **L14**: análogo a L10 con `maxRight`.
15. **L15**: avanza el puntero derecho.
16. **L18**: devuelve el agua acumulada.

## 5. Paso a paso

Entrada: `height = [0,1,0,2,1,0,1,3,2,1,2,1]`, resultado esperado `6`.

| Paso | left | right | h[l] | h[r] | Rama | maxLeft | maxRight | water |
|---|---|---|---|---|---|---|---|---|
| 1 | 0 | 11 | 0 | 1 | izq (0<1), 0>=0 → maxLeft=0 | 0 | 0 | 0 |
| 2 | 1 | 11 | 1 | 1 | der (1>=1), 1>=0 → maxRight=1 | 0 | 1 | 0 |
| 3 | 1 | 10 | 1 | 2 | izq, 1>=0 → maxLeft=1 | 1 | 1 | 0 |
| 4 | 2 | 10 | 0 | 2 | izq, 0<1 → water+=1 | 1 | 1 | 1 |
| 5 | 3 | 10 | 2 | 2 | der, 2>=1 → maxRight=2 | 1 | 2 | 1 |
| 6 | 3 | 9 | 2 | 1 | der, 1<2 → water+=1 | 1 | 2 | 2 |
| 7 | 3 | 8 | 2 | 2 | der, 2>=2 → maxRight=2 | 1 | 2 | 2 |
| 8 | 3 | 7 | 2 | 3 | izq, 2>=1 → maxLeft=2 | 2 | 2 | 2 |
| 9 | 4 | 7 | 1 | 3 | izq, 1<2 → water+=1 | 2 | 2 | 3 |
| 10 | 5 | 7 | 0 | 3 | izq, 0<2 → water+=2 | 2 | 2 | 5 |
| 11 | 6 | 7 | 1 | 3 | izq, 1<2 → water+=1 | 2 | 2 | 6 |

Fin: `left == right == 7`, el bucle termina. Resultado `6`.

## 6. Complejidad

- Tiempo: O(n). Cada puntero avanza como máximo n veces.
- Espacio: O(1). Sólo variables escalares.
