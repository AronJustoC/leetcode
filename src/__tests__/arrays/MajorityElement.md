# MajorityElement (1.6.14)

Fuente: LeetCode #169. `solution.ts` es un stub; el código de referencia está en este archivo y no se modificó.

## 1. Planteamiento y premisa

Se da un arreglo `nums` de tamaño `n`. Hay que devolver el elemento mayoritario: el que aparece más de `⌊n / 2⌋` veces. El enunciado garantiza que siempre existe.

Restricciones: `1 <= n <= 5 * 10^4`, `-10^9 <= nums[i] <= 10^9`.

Follow-up: resolverlo en tiempo lineal y espacio O(1).

## 2. Enfoque

Algoritmo de Boyer-Moore (voto por mayoría). Se mantiene un candidato y un contador:

- Si el contador está en 0, el valor actual pasa a ser el candidato.
- Si el valor actual es igual al candidato, el contador sube; si es distinto, baja.

Por qué funciona: cada par de valores distintos se "cancela" entre sí. Como el mayoritario aparece más de la mitad de las veces, no puede cancelarse por completo, así que al final el candidato es el mayoritario. No hace falta un segundo recorrido porque el enunciado garantiza que existe.

## 3. Código de referencia

```ts
export function majorityElement(nums: number[]): number {
  let candidate = nums[0];
  let count = 0;
  for (const num of nums) {
    if (count === 0) {
      candidate = num;
    }
    count += num === candidate ? 1 : -1;
  }
  return candidate;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Recibe `nums` y devuelve el `number` mayoritario.
2. **Línea 2**: el candidato inicial es el primer valor. Cualquier valor sirve porque el contador empieza en 0 y se reasigna en la primera iteración.
3. **Línea 3**: `count` lleva el balance de votos del candidato actual.
4. **Línea 4**: recorre todos los valores.
5. **Línea 5**: si no hay candidato con votos vigentes...
6. **Línea 6**: ...el valor actual pasa a ser el nuevo candidato.
7. **Línea 7**: cierra el `if`.
8. **Línea 8**: suma 1 si el valor coincide con el candidato y resta 1 si no.
9. **Línea 9**: cierra el `for`.
10. **Línea 10**: devuelve el candidato que sobrevivió a todas las cancelaciones.
11. **Línea 11**: cierra la función.

## 5. Paso a paso

Entrada: `nums = [2, 2, 1, 1, 1, 2, 2]`. Resultado esperado: `2`.

Estado inicial: `candidate = 2`, `count = 0`.

- Valor 2: `count = 0`, candidato = 2. Luego `count = 1`. Estado: `cand=2`, `count=1`.
- Valor 2: igual al candidato, `count = 2`. Estado: `cand=2`, `count=2`.
- Valor 1: distinto, `count = 1`. Estado: `cand=2`, `count=1`.
- Valor 1: distinto, `count = 0`. Estado: `cand=2`, `count=0`.
- Valor 1: `count = 0`, candidato = 1. Luego `count = 1`. Estado: `cand=1`, `count=1`.
- Valor 2: distinto, `count = 0`. Estado: `cand=1`, `count=0`.
- Valor 2: `count = 0`, candidato = 2. Luego `count = 1`. Estado: `cand=2`, `count=1`.

Resultado: `2`.

## 6. Complejidad

- Tiempo: O(n), una sola pasada.
- Espacio: O(1), dos variables. Cumple el follow-up.
