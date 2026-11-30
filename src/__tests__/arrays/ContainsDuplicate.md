# Contains Duplicate (217)

## 1. Planteamiento y premisa

Dado `nums`, devolver `true` si algún valor aparece al menos dos veces y `false` si todos son distintos.

Restricciones: `1 <= nums.length <= 10^5`, valores en `[-10^9, 10^9]`.

## 2. Enfoque

Un `Set` guarda los valores ya vistos. Al procesar cada número:
- Si ya está en el `Set`, es un duplicado: devolver `true`.
- Si no, insertarlo y seguir.

Por qué funciona: la búsqueda y la inserción en un `Set` son O(1) promedio, así que una sola pasada basta.

## 3. Código de referencia

```ts
export function containsDuplicate(nums: number[]): boolean {
  const seen = new Set<number>();
  for (const num of nums) {
    if (seen.has(num)) return true;
    seen.add(num);
  }
  return false;
}
```

## 4. Explicación línea por línea

1. Línea 1: firma; recibe el array y devuelve un booleano.
2. Línea 2: `Set` vacío con los valores vistos hasta ahora.
3. Línea 3: recorre cada número en orden.
4. Línea 4: si el número ya fue visto, hay duplicado; se corta la búsqueda.
5. Línea 5: registra el número como visto.
6. Línea 6: cierre del bucle.
7. Línea 7: no hubo repetidos.
8. Línea 8: cierre de la función.

## 5. Paso a paso

Entrada: `nums = [1, 2, 3, 1]`.

| Paso | num | seen antes | ¿en seen? | seen después |
|---|---|---|---|---|
| 1 | 1 | {} | no | {1} |
| 2 | 2 | {1} | no | {1, 2} |
| 3 | 3 | {1, 2} | no | {1, 2, 3} |
| 4 | 1 | {1, 2, 3} | sí | devuelve `true` |

## 6. Complejidad

- Tiempo: O(n).
- Espacio: O(n) en el peor caso (todos distintos).

Alternativa: ordenar y comparar vecinos da O(n log n) tiempo y O(1) espacio extra (si se ordena in-place); es más lenta, pero no usa memoria adicional proporcional a n.
