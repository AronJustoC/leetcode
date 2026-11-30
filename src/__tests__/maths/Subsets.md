# 1.9.4. Subsets

## 1. Planteamiento y premisa

LeetCode #78. Dado un arreglo de enteros `nums` con elementos únicos, devuelve todos los subconjuntos (el conjunto potencia). No puede haber subconjuntos duplicados; el orden de salida es libre.

Restricciones: `1 <= nums.length <= 10`, `-10 <= nums[i] <= 10`, elementos únicos.

Ejemplo: `[1,2,3]` produce 8 subconjuntos: `[]`, `[1]`, `[2]`, `[1,2]`, `[3]`, `[1,3]`, `[2,3]`, `[1,2,3]`.

## 2. Enfoque

Backtracking sobre un árbol de decisiones binario: para cada elemento, decidir **no incluirlo** y seguir, o **incluirlo**, seguir y deshacer la decisión (`pop`).

Cuando el índice llega al final, el arreglo `current` es un subconjunto completo y se copia al resultado.

Por qué funciona: cada elemento tiene exactamente dos opciones (dentro o fuera), y todas las combinaciones de esas opciones son las `2^n` rutas hasta una hoja. Como los elementos son únicos, cada ruta produce un subconjunto distinto, sin duplicados.

## 3. Código de referencia

`solution.ts` es un stub (`throw new Error('Not implemented')`), así que no se modificó; esta es la referencia.

```ts
export function subsets(nums: number[]): number[][] {
  const result: number[][] = [];
  const current: number[] = [];
  const backtrack = (i: number): void => {
    if (i === nums.length) {
      result.push([...current]);
      return;
    }
    backtrack(i + 1);
    current.push(nums[i]);
    backtrack(i + 1);
    current.pop();
  };
  backtrack(0);
  return result;
}
```

## 4. Explicación línea por línea

1. **L1**: firma; recibe `nums` y devuelve un arreglo de arreglos.
2. **L2**: `result` guarda todos los subconjuntos encontrados.
3. **L3**: `current` es la combinación en construcción, compartida por todas las llamadas.
4. **L4**: `backtrack(i)` decide sobre `nums[i]` y `i` es el elemento actual.
5. **L5**: caso base: ya se decidió sobre todos los elementos.
6. **L6**: se guarda una **copia** de `current` (`[...current]`). Sin la copia, todos los resultados apuntarían al mismo arreglo mutable.
7. **L7**: fin de esta rama.
8. **L8**: cierre del caso base.
9. **L9**: rama "excluir `nums[i]`": pasa al siguiente sin tocar `current`.
10. **L10**: rama "incluir `nums[i]`": añade el elemento a `current`.
11. **L11**: explora la rama con el elemento ya incluido.
12. **L12**: deshace la decisión (`pop`) para que `current` vuelva a su estado anterior antes de volver al nivel superior.
13. **L13**: cierre de `backtrack`.
14. **L14**: inicia la recursión desde el índice 0.
15. **L15**: devuelve todos los subconjuntos.
16. **L16**: cierre de la función.

## 5. Paso a paso: `nums = [1, 2]`

Árbol de decisiones (la rama de la izquierda es "excluir", la de la derecha es "incluir"):

| Llamada | Decisión | `current` al llegar al caso base (L5) | Resultado |
|---|---|---|---|
| `bt(0)` excluye 1 -> `bt(1)` excluye 2 | - | `[]` | `[[]]` |
| `bt(1)` incluye 2 | `current = [2]` | `[2]` | `[[], [2]]` |
| `bt(0)` incluye 1 -> `bt(1)` excluye 2 | `current = [1]` | `[1]` | `[[], [2], [1]]` |
| `bt(1)` incluye 2 | `current = [1, 2]` | `[1, 2]` | `[[], [2], [1], [1,2]]` |

Cada `pop` (L12) al volver devuelve `current` a `[]` o `[1]` antes de la siguiente rama. El orden de salida no coincide con el del enunciado, lo cual está permitido.

## 6. Complejidad

- Tiempo: O(n · 2^n). Hay 2^n hojas y copiar cada subconjunto cuesta O(n).
- Espacio: O(n) de pila (profundidad de recursión), sin contar el resultado.
