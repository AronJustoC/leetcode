# 1.6.22. Intersection of Two Arrays (LeetCode #349)

## 1. Planteamiento y premisa

Dados `nums1` y `nums2`, devolver un arreglo con los valores presentes en ambos. Cada valor debe aparecer una sola vez en el resultado. El orden es libre.

Restricciones: `1 <= longitud <= 1000`, valores en `[0, 1000]`.

Nota: `solution.ts` es un stub (`throw new Error('Not implemented')`). No se modificó. El código de abajo es la referencia.

## 2. Enfoque

Un `Set` con los valores de `nums1` permite comprobar pertenencia en O(1). Se recorre `nums2` y se agrega al resultado cada valor que esté en el `Set`. Un segundo `Set` de resultado elimina los duplicados automáticamente.

## 3. Código de referencia

```ts
export function intersection(nums1: number[], nums2: number[]): number[] {
  const inFirst = new Set(nums1);
  const result = new Set<number>();
  for (const x of nums2) {
    if (inFirst.has(x)) {
      result.add(x);
    }
  }
  return [...result];
}
```

## 4. Explicación línea por línea

1. Línea 1: firma; devuelve el arreglo de intersección.
2. Línea 2: `inFirst` contiene los valores distintos de `nums1`.
3. Línea 3: `result` guarda la intersección sin repetidos.
4. Línea 4: recorre `nums2`.
5. Línea 5: si el valor también está en `nums1`...
6. Línea 6: ...se agrega al resultado (si ya estaba, no cambia).
7. Línea 7: cierra el `if`.
8. Línea 8: cierra el `for`.
9. Línea 9: convierte el `Set` resultante en arreglo.
10. Línea 10: cierra la función.

## 5. Paso a paso con ejemplo

Entrada: `nums1 = [4,9,5]`, `nums2 = [9,4,9,8,4]` (salida válida `[9,4]`).

`inFirst = {4, 9, 5}`, `result = {}`.

| x de `nums2` | ¿en `inFirst`? | Acción | `result` |
|--------------|----------------|--------|----------|
| 9 | sí | add 9 | `{9}` |
| 4 | sí | add 4 | `{9, 4}` |
| 9 | sí | ya estaba | `{9, 4}` |
| 8 | no | se omite | `{9, 4}` |
| 4 | sí | ya estaba | `{9, 4}` |

Resultado: `[9,4]`.

## 6. Complejidad

- Tiempo: O(n + m), construir un `Set` de `nums1` y recorrer `nums2`.
- Espacio: O(n) para el `Set` de `nums1` y el resultado, como indica el README.
