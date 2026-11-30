# 1.6.17. Nested List Weight Sum II (LeetCode #364)

## 1. Planteamiento y premisa

Dada una lista anidada `nestedList` de enteros y listas, la profundidad de un entero es el número de listas que lo contienen. Sea `maxDepth` la profundidad máxima. El peso de un entero es `maxDepth - profundidad + 1`. Hay que devolver la suma de cada entero multiplicado por su peso.

Restricciones: `1 <= nestedList.length <= 50`, valores en `[-100, 100]`, profundidad máxima `<= 50`, sin listas vacías.

Nota: `solution.ts` es un stub (`throw new Error('Not implemented')`). No se modificó. El código de abajo es la referencia.

## 2. Enfoque

Al revés que el problema 1.6.16, el peso crece hacia la superficie. Se recorre la estructura nivel por nivel (BFS) y se acumula:

- `unweighted`: suma de todos los enteros vistos hasta el nivel actual.
- `weighted`: en cada nivel se suma `unweighted` a `weighted`.

Un entero en profundidad `d` se suma en las iteraciones `d, d+1, ..., maxDepth`, es decir `maxDepth - d + 1` veces, que es exactamente su peso. No hace falta conocer `maxDepth` de antemano: el bucle termina cuando no quedan elementos.

## 3. Código de referencia

```ts
import { NestedInteger } from '../1.6.16-nested-list-weight-sum/solution';
export function depthSumInverse(nestedList: NestedInteger[]): number {
  let unweighted = 0;
  let weighted = 0;
  let level = nestedList;
  while (level.length > 0) {
    const next: NestedInteger[] = [];
    for (const item of level) {
      if (item.isInteger()) {
        unweighted += item.getInteger() ?? 0;
      } else {
        for (const child of item.getList()) next.push(child);
      }
    }
    weighted += unweighted;
    level = next;
  }
  return weighted;
}
```

## 4. Explicación línea por línea

1. Línea 1: importa el tipo `NestedInteger` del problema 1.6.16.
2. Línea 2: firma; recibe la lista de nivel superior y devuelve el total ponderado.
3. Línea 3: `unweighted` acumula la suma de enteros ya vistos (sin peso).
4. Línea 4: `weighted` acumula el resultado final.
5. Línea 5: `level` es el nivel actual; empieza en la lista raíz.
6. Línea 6: se itera mientras el nivel tenga elementos.
7. Línea 7: `next` guardará los elementos del siguiente nivel.
8. Línea 8: recorre cada elemento del nivel actual.
9. Línea 9: si el elemento es un entero...
10. Línea 10: ...lo suma a `unweighted`. `?? 0` evita `null` en el tipo.
11. Línea 11: si no, es una lista.
12. Línea 12: sus hijos pasan al siguiente nivel.
13. Línea 13: cierra el `else`.
14. Línea 14: cierra el `for` de elementos.
15. Línea 15: `weighted += unweighted` cuenta cada entero de los niveles ya procesados una vez más por nivel; esto da el peso.
16. Línea 16: avanza al siguiente nivel.
17. Línea 17: cierra el `while`; termina cuando no hay más niveles.
18. Línea 18: devuelve el total ponderado.
19. Línea 19: cierra la función.

## 5. Paso a paso con ejemplo

Entrada: `nestedList = [1,[4,[6]]]` (salida esperada 17).

| Nivel | Elementos del nivel | Enteros sumados | `unweighted` | `weighted` (+= unweighted) |
|-------|---------------------|-----------------|--------------|----------------------------|
| Inicio | `[1, [4,[6]]]` | - | 0 | 0 |
| 1 | `1`, `[4,[6]]` | `1` | 1 | 1 |
| 2 | `4`, `[6]` | `4` | 5 | 6 |
| 3 | `6` | `6` | 11 | 17 |
| 4 | (vacío) | - | 11 | 17, fin del bucle |

Resultado: `17`. Comprobación: `1*3 + 4*2 + 6*1 = 17`.

## 6. Complejidad

- Tiempo: O(n), cada elemento (entero o lista) se visita una vez. Con n el total de nodos.
- Espacio: O(W), donde W es el mayor número de elementos en un mismo nivel; en el peor caso O(n).

Discrepancia: el README indica O(d) de espacio. Eso aplica a una versión recursiva por profundidad. La versión BFS de arriba usa memoria proporcional al ancho del nivel.
