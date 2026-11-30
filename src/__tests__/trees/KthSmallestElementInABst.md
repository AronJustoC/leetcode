# 1.3.27. Kth Smallest Element in a BST (LeetCode #230)

## 1. Planteamiento y premisa

Dada la raíz de un BST con `n` nodos y un entero `k` (1 ≤ k ≤ n ≤ 10⁴), devolver el k-ésimo valor más pequeño (indexado desde 1). Follow-up: si el árbol cambia mucho y se consulta a menudo, cómo optimizar.

## 2. Enfoque

El inorden de un BST sale en orden creciente. Se hace un inorden iterativo con pila, contando los nodos visitados, y se devuelve el valor cuando el contador llega a `k`. No hace falta recorrer el árbol completo.

Por qué funciona: el nodo número `k` del inorden es exactamente el k-ésimo más pequeño.

## 3. Código de referencia

```ts
export function kthSmallest(root: TreeNode | null, k: number): number {
  const stack: TreeNode[] = [];
  let node = root;
  let remaining = k;
  while (node !== null || stack.length > 0) {
    while (node !== null) {
      stack.push(node);
      node = node.left;
    }
    node = stack.pop()!;
    remaining -= 1;
    if (remaining === 0) return node.val;
    node = node.right;
  }
  throw new Error('k fuera de rango');
}
```

## 4. Explicación línea por línea

1. **Línea 2**: pila que simula la recursión del inorden.
2. **Línea 3**: nodo actual del recorrido.
3. **Línea 4**: cuántos nodos faltan por contar.
4. **Línea 5**: continúa mientras haya nodo actual o pila pendiente.
5. **Línea 6**: baja hasta el más a la izquierda, apilando el camino.
6. **Línea 7**: apila el nodo.
7. **Línea 8**: sigue por la izquierda.
8. **Línea 10**: saca el siguiente nodo en orden (el menor no visitado).
9. **Línea 11**: cuenta este nodo; ese nodo es el siguiente en orden creciente.
10. **Línea 12**: si es el k-ésimo, se devuelve.
11. **Línea 13**: después de visitar el nodo, se pasa a su subárbol derecho.
12. **Línea 15**: solo se alcanza si `k` excede el número de nodos (no ocurre con las restricciones).

## 5. Paso a paso con ejemplo

Entrada: `root = [5,3,6,2,4,null,null,1]`, `k = 3`. Árbol: 5 (izq 3, der 6); 3 (izq 2, der 4); 2 (izq 1).

| Paso | Acción | `stack` | `remaining` | Visitado |
|---|---|---|---|---|
| 1 | apilar 5, 3, 2, 1 | [5,3,2,1] | 3 | — |
| 2 | pop 1, cuenta | [5,3,2] | 2 | 1 |
| 3 | `node` = 1.right = null | [5,3,2] | 2 | — |
| 4 | pop 2, cuenta | [5,3] | 1 | 2 |
| 5 | `node` = 2.right = null | [5,3] | 1 | — |
| 6 | pop 3, cuenta → 0 | [5] | 0 | 3 → devuelve 3 |

Resultado: `3`.

## 6. Complejidad

- **Tiempo**: O(h + k). Bajar al primer nodo cuesta O(h) y cada nodo contado cuesta O(1) amortizado.
- **Espacio**: O(h) por la pila.

Follow-up (resumen, sin implementar): si hay muchas inserciones y consultas, cada nodo guarda el tamaño de su subárbol izquierdo y la búsqueda baja en O(h) por rango.
