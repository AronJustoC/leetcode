# 1.9.24. Find K Pairs with Smallest Sums (LeetCode #373)

> `solution.ts` es un stub (`Not implemented`); el código de referencia está abajo.

## 1. Planteamiento y premisa

Dos arreglos `nums1` y `nums2`, ambos ordenados de forma no decreciente. Un par es `(u, v)` con `u` de `nums1` y `v` de `nums2`.

Devuelve los `k` pares con las sumas más pequeñas (1 <= k <= 10^4, `k <= nums1.length * nums2.length`).

Ejemplo: `nums1 = [1,7,11]`, `nums2 = [2,4,6]`, `k = 3` → `[[1,2],[1,4],[1,6]]`.

## 2. Enfoque

Es un problema de "k-ésimo mínimo" con un min-heap. Idea:
- Cada par `(i, j)` tiene suma `nums1[i] + nums2[j]`.
- Como `nums2` está ordenado, para cada `i` la suma crece con `j`. Por eso, para cada `i`, basta con explorar `j = 0, 1, 2...`.
- Se empieza con los pares `(i, 0)` para todos los `i` en el heap. Cada vez que se saca `(i, j)`, se agrega su sucesor `(i, j+1)`.
- El heap siempre contiene el frontera de candidatos, así que el mínimo que sale es el siguiente par más pequeño.

## 3. Código de referencia

```ts
export function kSmallestPairs(nums1: number[], nums2: number[], k: number): number[][] {
  const heap: [number, number, number][] = [];
  const push = (e: [number, number, number]) => {
    heap.push(e);
    let c = heap.length - 1;
    while (c > 0) {
      const p = (c - 1) >> 1;
      if (heap[p][0] <= heap[c][0]) break;
      [heap[p], heap[c]] = [heap[c], heap[p]];
      c = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop()!;
    if (heap.length > 0) {
      heap[0] = last;
      let p = 0;
      for (;;) {
        const l = 2 * p + 1, r = l + 1;
        let m = p;
        if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
        if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
        if (m === p) break;
        [heap[p], heap[m]] = [heap[m], heap[p]];
        p = m;
      }
    }
    return top;
  };
  const res: number[][] = [];
  for (let i = 0; i < Math.min(nums1.length, k); i++) {
    push([nums1[i] + nums2[0], i, 0]);
  }
  while (res.length < k && heap.length > 0) {
    const [, i, j] = pop();
    res.push([nums1[i], nums2[j]]);
    if (j + 1 < nums2.length) push([nums1[i] + nums2[j + 1], i, j + 1]);
  }
  return res;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Recibe los dos arreglos y `k`, y devuelve una lista de pares.
2. **Línea 2**: heap como arreglo de tuplas `[suma, i, j]`. La comparación se hace por `suma`.
3. **Línea 3**: `push` inserta una tupla y mantiene la propiedad de heap.
4. **Línea 4**: agrega la tupla al final del arreglo.
5. **Línea 5**: `c` es la posición del nuevo elemento.
6. **Línea 6**: sube mientras `c` tenga padre.
7. **Línea 7**: el padre de `c` en un heap binario es `(c - 1) >> 1`.
8. **Línea 8**: si el padre ya es menor o igual, el heap está bien y termina.
9. **Línea 9**: intercambia el hijo con el padre.
10. **Línea 10**: sigue subiendo desde el padre.
11. **Línea 11**: cierre del `while`.
12. **Línea 12**: cierre de `push`.
13. **Línea 13**: `pop` saca la tupla de menor suma.
14. **Línea 14**: guarda la raíz (el mínimo) para devolverla al final.
15. **Línea 15**: quita el último elemento del arreglo.
16. **Línea 16**: si quedan elementos, el último pasa a la raíz.
17. **Línea 17**: coloca `last` en la posición 0.
18. **Línea 18**: `p` es la posición que está bajando.
19. **Línea 19**: bucle de bajada.
20. **Línea 20**: posiciones de los hijos izquierdo `l` y derecho `r`.
21. **Línea 21**: `m` será el índice del menor entre `p` y sus hijos.
22. **Línea 22**: si el hijo izquierdo es menor que `heap[m]`, `m` pasa a ser `l`.
23. **Línea 23**: lo mismo para el hijo derecho.
24. **Línea 24**: si `p` ya es el menor, el heap está bien y termina.
25. **Línea 25**: intercambia con el hijo menor.
26. **Línea 26**: sigue bajando.
27. **Línea 27**: cierre del bucle de bajada.
28. **Línea 28**: cierre del `if` de `heap.length > 0`.
29. **Línea 29**: devuelve el mínimo que se guardó en la línea 14.
30. **Línea 30**: cierre de `pop`.
31. **Línea 31**: arreglo de resultado.
32. **Línea 32**: inserta el par inicial `(i, 0)` para cada `i`, sin pasar de `k` ni de `nums1.length`. Con `k` pares basta con los primeros `k` índices.
33. **Línea 33**: la tupla es `[nums1[i] + nums2[0], i, 0]`.
34. **Línea 34**: cierre del `for`.
35. **Línea 35**: repite hasta tener `k` resultados o quedarse sin candidatos.
36. **Línea 36**: saca el par de menor suma. La desestructuración ignora la suma (`,`) y guarda `i` y `j`.
37. **Línea 37**: agrega el par `[nums1[i], nums2[j]]` al resultado.
38. **Línea 38**: si existe `j + 1`, agrega su sucesor `(i, j+1)` al heap.
39. **Línea 39**: cierre del `while`.
40. **Línea 40**: devuelve los `k` pares.
41. **Línea 41**: cierre de la función.

## 5. Paso a paso con ejemplo

`nums1 = [1, 7, 11]`, `nums2 = [2, 4, 6]`, `k = 3`. En el heap se muestra solo la suma y el par `(i, j)`.

**Inicio (línea 32–34)**: `min(3, 3) = 3` iteraciones, se insertan `(0,0)=3`, `(1,0)=9`, `(2,0)=13`.
Heap: `{3(0,0), 9(1,0), 13(2,0)}`. Resultado: `[]`.

**Iteración 1 (línea 35–38)**:
- `pop` → `3(0,0)`. Resultado: `[[1,2]]`.
- Sucesor `(0,1)` con suma `1+4=5`. Heap: `{5(0,1), 9(1,0), 13(2,0)}`.

**Iteración 2**:
- `pop` → `5(0,1)`. Resultado: `[[1,2],[1,4]]`.
- Sucesor `(0,2)` con suma `1+6=7`. Heap: `{7(0,2), 9(1,0), 13(2,0)}`.

**Iteración 3**:
- `pop` → `7(0,2)`. Resultado: `[[1,2],[1,4],[1,6]]`.
- Ya hay `k = 3` resultados → termina el `while`.

Salida: `[[1,2],[1,4],[1,6]]`.

Caso con empate, `nums1 = [1,1,2]`, `nums2 = [1,2,3]`, `k = 2`: se insertan `(0,0)=2` y `(1,0)=2`. Se saca uno (`[1,1]`) y se agrega `(0,1)=3`. El siguiente mínimo es el `(1,0)=2`, que da `[1,1]`. Salida: `[[1,1],[1,1]]`.

## 6. Complejidad

- Tiempo: O(k log k). El heap tiene como máximo `min(n1, k) + k` elementos, y hay `k` extracciones y como máximo `k` inserciones, cada una O(log k). Las inserciones iniciales cuestan O(min(n1, k) log k), que cae dentro de la misma cota.
- Espacio: O(k) para el heap y el resultado.
