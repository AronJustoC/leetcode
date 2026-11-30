# 1.4.1. Number of Connected Components in an Undirected Graph (LeetCode #323)

## 1. Planteamiento y premisa

- Grafo no dirigido con `n` nodos (`0` a `n - 1`) y lista de aristas `edges`.
- Devolver cuántas componentes conexas tiene el grafo.
- Restricciones: `1 <= n <= 2000`, `edges.length <= 5000`, sin aristas repetidas ni auto-bucles.

## 2. Enfoque

Empezar con `n` componentes (cada nodo aislado). Por cada arista `[a, b]`:

- Si `a` y `b` ya están en la misma componente, no cambia nada.
- Si no, se unen y el contador baja en 1.

Esto es **Union-Find** (conjuntos disjuntos). `find` busca la raíz de un nodo; `union` une dos raíces. Se usan dos optimizaciones: compresión de camino (path halving) y unión por rango, que mantienen los árboles casi planos.

Alternativa: DFS/BFS sobre lista de adyacencia, contando cuántas veces se arranca una búsqueda nueva.

## 3. Código de referencia

```ts
export function countComponents(n: number, edges: number[][]): number {
  const parent = Array.from({ length: n }, (_, i) => i);
  const rank = new Array<number>(n).fill(0);
  let components = n;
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
    if (ra === rb) continue;
    if (rank[ra] < rank[rb]) parent[ra] = rb;
    else if (rank[ra] > rank[rb]) parent[rb] = ra;
    else {
      parent[rb] = ra;
      rank[ra]++;
    }
    components--;
  }
  return components;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma. Recibe `n` y `edges`, devuelve el número de componentes.
2. **Línea 2**: `parent[i] = i`. Cada nodo es su propia raíz al inicio.
3. **Línea 3**: `rank[i] = 0`. Altura estimada del árbol de cada raíz, para decidir cómo unir.
4. **Línea 4**: `components = n`. Al inicio hay `n` componentes.
5. **Línea 5**: inicio de `find`.
6. **Línea 6**: mientras `x` no sea su propia raíz, sigue subiendo.
7. **Línea 7**: path halving. `x` apunta a su abuelo, acortando el camino.
8. **Línea 8**: avanza `x` al nuevo padre.
9. **Línea 9**: cierre del `while`.
10. **Línea 10**: al llegar a la raíz, la devuelve.
11. **Línea 11**: cierre de `find`.
12. **Línea 12**: recorre cada arista `[a, b]`.
13. **Línea 13**: raíz de `a`.
14. **Línea 14**: raíz de `b`.
15. **Línea 15**: si ya están conectados, la arista no reduce componentes. Se salta.
16. **Línea 16**: unión por rango. Si la raíz `ra` es más baja, se cuelga de `rb`.
17. **Línea 17**: caso simétrico: `rb` es más baja, se cuelga de `ra`.
18. **Línea 18**: rangos iguales. Se elige una raíz arbitraria.
19. **Línea 19**: `rb` pasa a colgar de `ra`.
20. **Línea 20**: como se añadió un nivel, sube el rango de `ra`.
21. **Línea 21**: cierre del bloque `else`.
22. **Línea 22**: se unieron dos componentes distintas: se resta 1.
23. **Línea 23**: cierre del `for`.
24. **Línea 24**: número final de componentes.
25. **Línea 25**: cierre de la función.

## 5. Paso a paso con un ejemplo

Entrada del enunciado: `n = 5`, `edges = [[0,1],[1,2],[3,4]]`.

Estado inicial: `parent = [0,1,2,3,4]`, `rank = [0,0,0,0,0]`, `components = 5`.

| Arista | find(a), find(b) | Acción | parent | components |
|---|---|---|---|---|
| [0,1] | 0, 1 | Distintas, rangos iguales: `parent[1] = 0`, `rank[0] = 1` | [0,0,2,3,4] | 4 |
| [1,2] | 0, 2 | Distintas, `rank[0] > rank[2]`: `parent[2] = 0` | [0,0,0,3,4] | 3 |
| [3,4] | 3, 4 | Distintas, rangos iguales: `parent[4] = 3`, `rank[3] = 1` | [0,0,0,3,3] | 2 |

Resultado: **2** (componentes `{0,1,2}` y `{3,4}`).

## 6. Complejidad

- **Tiempo**: O(n + e·α(n)), donde α es la inversa de Ackermann (prácticamente constante).
- **Espacio**: O(n) para `parent` y `rank`.
