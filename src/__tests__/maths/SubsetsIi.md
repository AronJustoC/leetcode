# 1.9.5. Subsets II

## 1. Planteamiento y premisa

LeetCode #90. Dado un arreglo de enteros `nums` que **puede contener duplicados**, devuelve todos los subconjuntos posibles sin repetir ninguno. El orden de salida es libre.

Restricciones: `1 <= nums.length <= 10`, `-10 <= nums[i] <= 10`.

Ejemplo: `[1,2,2]` -> `[[], [1], [1,2], [1,2,2], [2], [2,2]]`. Aquí `[2]` aparece una sola vez aunque haya dos `2`.

## 2. Enfoque

Ordenar `nums` para que los duplicados queden juntos y hacer backtracking donde **cada nodo del árbol es un subconjunto válido** (se guarda al entrar). Para evitar repetidos, en cada nivel del bucle se salta un valor si es igual al anterior **y** el anterior no se usó en ese mismo nivel (`i > start`).

Por qué funciona: si dos valores iguales estuvieran en el mismo nivel, generarían los mismos subconjuntos. Al saltar `sorted[i] === sorted[i-1]` cuando `i > start`, solo se elige el primer `2` de cada grupo de duplicados por nivel. Eso sigue permitiendo `[2,2]` porque la segunda `2` se toma en un nivel más profundo (`start` ya avanzó).

## 3. Código de referencia

`solution.ts` es un stub (`throw new Error('Not implemented')`), así que no se modificó; esta es la referencia.

```ts
export function subsetsWithDup(nums: number[]): number[][] {
  const sorted = [...nums].sort((a, b) => a - b);
  const result: number[][] = [];
  const current: number[] = [];
  const backtrack = (start: number): void => {
    result.push([...current]);
    for (let i = start; i < sorted.length; i++) {
      if (i > start && sorted[i] === sorted[i - 1]) continue;
      current.push(sorted[i]);
      backtrack(i + 1);
      current.pop();
    }
  };
  backtrack(0);
  return result;
}
```

## 4. Explicación línea por línea

1. **L1**: firma; recibe `nums` y devuelve arreglo de arreglos.
2. **L2**: copia `nums` (`[...nums]`) para no mutar la entrada y la ordena de menor a mayor, agrupando duplicados.
3. **L3**: `result` guarda los subconjuntos.
4. **L4**: `current` es la combinación en construcción.
5. **L5**: `backtrack(start)` genera extensiones de `current` usando elementos desde el índice `start`.
6. **L6**: cada llamada registra `current` como subconjunto válido (incluido el `[]` inicial).
7. **L7**: prueba cada elemento candidato desde `start` hasta el final.
8. **L8**: salta el candidato si es duplicado del anterior **en el mismo nivel** (`i > start`). El primer elemento de cada grupo de duplicados sí se usa.
9. **L9**: incluye `sorted[i]` en la combinación.
10. **L10**: recursión con `i + 1`: el siguiente elemento a elegir es posterior, así no se repiten órdenes (`[1,2]` y `[2,1]` no se generan).
11. **L11**: deshace la inclusión para probar el siguiente candidato.
12. **L12**: cierre del bucle.
13. **L13**: cierre de `backtrack`.
14. **L14**: arranca desde `start = 0`.
15. **L15**: devuelve el resultado.
16. **L16**: cierre de la función.

## 5. Paso a paso: `nums = [1, 2, 2]` (ya ordenado)

| Llamada | `current` | Acción |
|---|---|---|
| `bt(0)` | `[]` | guarda `[]`; i=0 incluye 1 |
| `bt(1)` | `[1]` | guarda `[1]`; i=1 incluye 2 |
| `bt(2)` | `[1,2]` | guarda `[1,2]`; i=2 incluye 2 |
| `bt(3)` | `[1,2,2]` | guarda `[1,2,2]`; bucle vacío |
| vuelta a `bt(2)` | `[1,2]` | pop; fin de bucle |
| vuelta a `bt(1)` | `[1]` | pop; i=2: `i > start` (2 > 1) y `sorted[2] === sorted[1]` -> salta |
| vuelta a `bt(0)` | `[]` | pop; i=1: `i > start` (1 > 0) pero `sorted[1] !== sorted[0]` (2 vs 1), no salta; incluye 2 |
| `bt(2)` | `[2]` | guarda `[2]`; i=2: `i > start` (2 > 2) no es cierto, incluye 2 |
| `bt(3)` | `[2,2]` | guarda `[2,2]` |
| vuelta a `bt(0)` | `[]` | pop; i=2: `i > start` (2 > 0) y `sorted[2] === sorted[1]` -> salta |

Resultado: `[], [1], [1,2], [1,2,2], [2], [2,2]`.

## 6. Complejidad

- Tiempo: O(n · 2^n) en el peor caso (sin duplicados), por el mismo motivo que Subsets. Ordenar es O(n log n), absorbido.
- Espacio: O(n) de pila auxiliar, sin contar el resultado.
