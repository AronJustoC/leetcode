# 1.6.19. Intersection of Two Arrays II (LeetCode #350)

## 1. Planteamiento y premisa

Dados `nums1` y `nums2`, devolver su intersección. Cada valor debe aparecer en el resultado tantas veces como aparezca en ambos arreglos (multiplicidad mínima). El orden del resultado es libre.

Restricciones: `1 <= longitud <= 1000`, valores en `[0, 1000]`.

Follow-ups del enunciado: caso con arreglos ordenados (dos punteros), caso con `nums1` mucho más pequeño que `nums2`, y caso con `nums2` en disco.

Nota: `solution.ts` es un stub (`throw new Error('Not implemented')`). No se modificó. El código de abajo es la referencia.

## 2. Enfoque

Mapa de conteos del primer arreglo. Después se recorre el segundo: si un valor tiene cuenta positiva, se agrega al resultado y se decrementa la cuenta. Así cada valor se empareja a lo sumo tantas veces como aparece en `nums1`, que es justo la multiplicidad mínima.

## 3. Código de referencia

```ts
export function intersect(nums1: number[], nums2: number[]): number[] {
  const counts = new Map<number, number>();
  for (const x of nums1) {
    counts.set(x, (counts.get(x) ?? 0) + 1);
  }
  const result: number[] = [];
  for (const x of nums2) {
    const c = counts.get(x) ?? 0;
    if (c > 0) {
      result.push(x);
      counts.set(x, c - 1);
    }
  }
  return result;
}
```

## 4. Explicación línea por línea

1. Línea 1: firma; devuelve el arreglo de intersección.
2. Línea 2: `counts` mapea valor a cuántas veces queda disponible en `nums1`.
3. Línea 3: recorre `nums1` para construir el mapa.
4. Línea 4: suma 1 a la cuenta del valor (0 si aún no existe).
5. Línea 5: cierra el `for`.
6. Línea 6: `result` acumula los emparejamientos.
7. Línea 7: recorre `nums2`.
8. Línea 8: cuenta disponible del valor actual (0 si no está en `nums1`).
9. Línea 9: solo si queda al menos una copia disponible...
10. Línea 10: ...se agrega al resultado.
11. Línea 11: consume una copia.
12. Línea 12: cierra el `if`.
13. Línea 13: cierra el `for`.
14. Línea 14: devuelve el resultado.
15. Línea 15: cierra la función.

## 5. Paso a paso con ejemplo

Entrada: `nums1 = [4,9,5]`, `nums2 = [9,4,9,8,4]` (salida válida `[9,4]`).

Mapa tras la primera pasada: `{4:1, 9:1, 5:1}`.

| x de `nums2` | `c` antes | Acción | Resultado | Mapa después |
|--------------|-----------|--------|-----------|--------------|
| 9 | 1 | agrega 9, `9→0` | `[9]` | `{4:1, 9:0, 5:1}` |
| 4 | 1 | agrega 4, `4→0` | `[9,4]` | `{4:0, 9:0, 5:1}` |
| 9 | 0 | se omite | `[9,4]` | igual |
| 8 | 0 | se omite | `[9,4]` | igual |
| 4 | 0 | se omite | `[9,4]` | igual |

Resultado: `[9,4]`.

## 6. Complejidad

- Tiempo: O(n + m), una pasada por cada arreglo, con operaciones de mapa O(1) promedio.
- Espacio: O(n) por el mapa de `nums1`. El README indica O(min(n,m)); eso se logra construyendo el mapa con el arreglo más pequeño.
