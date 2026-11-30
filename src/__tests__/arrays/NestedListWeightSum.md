# NestedListWeightSum (1.6.16)

Fuente: LeetCode #339. `solution.ts` es un stub; el código de referencia está en este archivo y no se modificó. La clase `NestedInteger` ya viene implementada en `solution.ts`.

## 1. Planteamiento y premisa

Se da `nestedList`, una lista de `NestedInteger`. Cada elemento es un entero o una lista de elementos del mismo tipo. La profundidad de un entero es el número de listas que lo contienen. Hay que devolver la suma de cada entero multiplicado por su profundidad.

Restricciones: `1 <= nestedList.length <= 50`, valores en `[-100, 100]`, profundidad máxima `<= 50`.

## 2. Enfoque

DFS recursivo sobre la estructura. Se pasa la profundidad como parámetro:

- Si el elemento es un entero, suma `valor * profundidad`.
- Si es una lista, se recorre con `profundidad + 1`.

La llamada inicial usa profundidad 1, porque los elementos de la lista más externa están dentro de una lista. Cada elemento se visita una vez, y la profundidad se conoce al bajar, así que no hace falta un segundo recorrido.

## 3. Código de referencia

```ts
export function depthSum(nestedList: NestedInteger[]): number {
  const sumAt = (list: NestedInteger[], depth: number): number => {
    let total = 0;
    for (const item of list) {
      if (item.isInteger()) {
        total += (item.getInteger() ?? 0) * depth;
      } else {
        total += sumAt(item.getList(), depth + 1);
      }
    }
    return total;
  };
  return sumAt(nestedList, 1);
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Recibe la lista anidada y devuelve la suma ponderada.
2. **Línea 2**: función auxiliar que suma una lista a una profundidad dada.
3. **Línea 3**: acumulador de la suma de esta lista.
4. **Línea 4**: recorre cada elemento de la lista actual.
5. **Línea 5**: pregunta si el elemento es un entero.
6. **Línea 6**: si lo es, suma su valor multiplicado por la profundidad actual. `?? 0` satisface el tipo `number | null`; con `isInteger()` ya verificado nunca se usa el 0.
7. **Línea 7**: si no es entero, es una lista.
8. **Línea 8**: suma recursivamente la lista interna con una profundidad más.
9. **Línea 9**: cierra el `if`/`else`.
10. **Línea 10**: cierra el `for`.
11. **Línea 11**: devuelve la suma de esta lista.
12. **Línea 12**: cierra `sumAt`.
13. **Línea 13**: arranca el recorrido con profundidad 1 para la lista más externa.
14. **Línea 14**: cierra la función.

## 5. Paso a paso

Entrada: `nestedList = [1, [4, [6]]]`. Resultado esperado: `1*1 + 4*2 + 6*3 = 27`.

Llamada inicial: `sumAt([1, [4, [6]]], 1)`, `total = 0`.

- Elemento `1` (entero): `total += 1 * 1`. Estado: `total = 1`.
- Elemento `[4, [6]]` (lista): llama `sumAt([4, [6]], 2)`.
  - Dentro, elemento `4` (entero): `total += 4 * 2 = 8`. Estado: `total = 8`.
  - Dentro, elemento `[6]` (lista): llama `sumAt([6], 3)`.
    - Elemento `6` (entero): `total += 6 * 3 = 18`. Retorna 18.
  - Retorna `8 + 18 = 26`.
- De vuelta en la llamada inicial: `total = 1 + 26 = 27`.

Resultado: `27`.

## 6. Complejidad

- Tiempo: O(n), donde n es el total de elementos anidados (enteros y listas). Cada uno se visita una vez.
- Espacio: O(d), donde d es la profundidad máxima, por la pila de recursión.
