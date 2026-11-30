# ShortestWordDistance (1.6.11)

Fuente: LeetCode #243. `solution.ts` es un stub; el código de referencia está en este archivo y no se modificó.

## 1. Planteamiento y premisa

Se da un arreglo de palabras `wordsDict` y dos palabras distintas `word1` y `word2` que existen en él. Hay que devolver la menor distancia entre una aparición de `word1` y una de `word2` (diferencia de índices).

Restricciones: `2 <= wordsDict.length <= 3 * 10^4`, palabras en minúsculas de hasta 10 letras, `word1 != word2`, ambas presentes.

## 2. Enfoque

Se recorre el arreglo una vez guardando el índice más reciente de cada palabra. Cada vez que se encuentra una de las dos, si ya se conoce la otra, se calcula la distancia entre la aparición actual y la más reciente de la otra. La distancia mínima con cualquier par siempre involucra la aparición más cercana previa, así que basta con comparar contra el último índice visto.

Como `word1 != word2`, un mismo índice nunca cuenta para las dos palabras; por eso se puede usar `else if`.

## 3. Código de referencia

```ts
export function shortestDistance(wordsDict: string[], word1: string, word2: string): number {
  let index1 = -1;
  let index2 = -1;
  let best = Infinity;
  for (let i = 0; i < wordsDict.length; i++) {
    if (wordsDict[i] === word1) {
      index1 = i;
    } else if (wordsDict[i] === word2) {
      index2 = i;
    }
    if (index1 !== -1 && index2 !== -1) {
      best = Math.min(best, Math.abs(index1 - index2));
    }
  }
  return best;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Recibe el arreglo y las dos palabras, y devuelve un `number`.
2. **Línea 2**: `index1` guarda la última posición de `word1`. `-1` indica que aún no apareció.
3. **Línea 3**: `index2` hace lo mismo para `word2`.
4. **Línea 4**: `best` empieza en `Infinity` para que cualquier distancia real lo reemplace.
5. **Línea 5**: recorre el arreglo de izquierda a derecha.
6. **Línea 6**: si la palabra actual es `word1`, se actualiza su último índice.
7. **Línea 7**: se actualiza `index1`.
8. **Línea 8**: si no es `word1` pero es `word2`, se actualiza `index2`. El `else if` es seguro porque las palabras son distintas.
9. **Línea 9**: se actualiza `index2`.
10. **Línea 10**: cierra el bloque de comparación.
11. **Línea 11**: solo calcula si ya se vio cada palabra al menos una vez.
12. **Línea 12**: toma la menor distancia entre la mejor conocida y la actual.
13. **Línea 13**: cierra el `if` de la línea 11.
14. **Línea 14**: cierra el `for`.
15. **Línea 15**: devuelve la distancia mínima.
16. **Línea 16**: cierra la función.

## 5. Paso a paso

Entrada: `wordsDict = ["practice", "makes", "perfect", "coding", "makes"]`, `word1 = "makes"`, `word2 = "coding"`. Resultado esperado: `1`.

Estado inicial: `index1 = -1`, `index2 = -1`, `best = Infinity`.

- `i = 0`, "practice": no coincide. Estado: `i1=-1`, `i2=-1`, `best=Inf`.
- `i = 1`, "makes" = `word1`: `index1 = 1`. Falta `word2`, no se calcula. Estado: `i1=1`, `i2=-1`, `best=Inf`.
- `i = 2`, "perfect": no coincide. Estado sin cambios.
- `i = 3`, "coding" = `word2`: `index2 = 3`. Ambos conocidos, `|1 - 3| = 2`, `best = 2`. Estado: `i1=1`, `i2=3`, `best=2`.
- `i = 4`, "makes" = `word1`: `index1 = 4`. `|4 - 3| = 1`, `best = 1`. Estado: `i1=4`, `i2=3`, `best=1`.

Resultado: `1`.

## 6. Complejidad

- Tiempo: O(n), una pasada.
- Espacio: O(1), tres variables.
