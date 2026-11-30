# 1.4.3. Graph Valid Tree (LeetCode #261)

## 1. Planteamiento y premisa

- Grafo no dirigido de `n` nodos (`0` a `n - 1`) con lista de aristas `edges`.
- Devolver `true` si las aristas forman un árbol válido.
- Un árbol es conexo y sin ciclos. Equivale a: **n - 1 aristas y ningún ciclo**.
- Restricciones: `1 <= n <= 2000`, `edges.length <= 5000`, sin auto-bucles ni aristas repetidas.

## 2. Enfoque

Propiedad clave: un grafo con `n` nodos y exactamente `n - 1` aristas, sin ciclos, es un bosque con una sola componente, es decir, un árbol.

Por eso el algoritmo es:

1. Si `edges.length !== n - 1`, devolver `false` de inmediato (sobran o faltan aristas).
2. Con Union-Find, unir cada arista. Si los dos extremos ya tienen la misma raíz, la arista cierra un ciclo y el resultado es `false`.
3. Si no aparece ningún ciclo, devolver `true`.

## 3. Código de referencia

```ts
export function validTree(n: number, edges: number[][]): boolean {
  if (edges.length !== n - 1) return false;
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  for (const [a, b] of edges) {
    const ra = find(a);
    const rb = find(b);
    if (ra === rb) return false;
    parent[ra] = rb;
  }
  return true;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Devuelve si el grafo es un árbol válido.
2. **Línea 2**: un árbol con `n` nodos tiene exactamente `n - 1` aristas. Si no, se descarta sin más.
3. **Línea 3**: `parent[i] = i`. Cada nodo empieza como raíz de su propio conjunto.
4. **Línea 4**: inicio de `find`.
5. **Línea 5**: sube por los padres hasta la raíz.
6. **Línea 6**: path halving. Acorta el camino.
7. **Línea 7**: avanza al padre.
8. **Línea 8**: cierre del `while`.
9. **Línea 9**: devuelve la raíz.
10. **Línea 10**: cierre de `find`.
11. **Línea 11**: recorre las aristas.
12. **Línea 12**: raíz de `a`.
13. **Línea 13**: raíz de `b`.
14. **Línea 14**: mismas raíces significa que `a` y `b` ya estaban conectados. La arista cierra un ciclo: no es árbol.
15. **Línea 15**: une los dos conjuntos colgando `ra` de `rb`.
16. **Línea 16**: cierre del `for`.
17. **Línea 17**: sin ciclos y con `n - 1` aristas, el grafo es un árbol.

Nota: esta versión no usa unión por rango. Con path halving el coste amortizado es O(log n) por operación. Con `n <= 2000` es más que suficiente. Si se quisiera el límite estricto, se añadiría unión por rango, como en el ejercicio 1.4.1.

## 5. Paso a paso con un ejemplo

Entrada del enunciado (caso válido): `n = 5`, `edges = [[0,1],[0,2],[0,3],[1,4]]`. Son 4 aristas = `n - 1`, así que se continúa.

Estado inicial: `parent = [0,1,2,3,4]`.

| Arista | find(a) | find(b) | Acción | parent |
|---|---|---|---|---|
| [0,1] | 1 | 1 | Distintas: `parent[0] = 1` | [1,1,2,3,4] |
| [0,2] | 1 | 2 | Distintas: `parent[1] = 2` | [1,2,2,3,4] |
| [0,3] | 2 | 3 | Distintas: `parent[2] = 3` | [2,2,3,3,4] |
| [1,4] | 3 | 4 | Distintas: `parent[3] = 4` | [2,3,3,4,4] |

Ninguna arista encontró la misma raíz en ambos extremos. Resultado: **true**.

Caso inválido del enunciado (`n = 5`, 5 aristas): `edges.length = 5 !== 4`, devuelve **false** en la línea 2 sin tocar Union-Find.

## 6. Complejidad

- **Tiempo**: O(n + e·log n) con path halving sin rango. Con unión por rango sería O(n·α(n)).
- **Espacio**: O(n) para `parent`.
