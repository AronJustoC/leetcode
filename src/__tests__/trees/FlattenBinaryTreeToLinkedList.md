# 1.3.21. Flatten Binary Tree to Linked List (LeetCode #114)

## 1. Planteamiento y premisa

Dada la raíz `root` de un árbol binario, aplanarlo en una lista enlazada usando la misma clase `TreeNode`:
- `right` apunta al siguiente nodo de la lista.
- `left` siempre es `null`.
- El orden de la lista es el de un recorrido en preorden.
- Modificar in-place; la función no devuelve nada.

Restricciones: entre 0 y 2000 nodos, valores entre -100 y 100. Follow-up: O(1) de espacio extra.

## 2. Enfoque

Para cada nodo con hijo izquierdo:
1. Buscar el predecesor en preorden dentro del subárbol izquierdo: el nodo más a la derecha de `left`.
2. Colgar el subárbol derecho original del final de ese subárbol (`pred.right = cur.right`).
3. Mover el subárbol izquierdo a la derecha (`cur.right = cur.left`) y poner `cur.left = null`.
4. Avanzar a `cur.right`.

Por qué funciona: el preorden de un nodo es `nodo → izquierda → derecha`. Al mover la izquierda delante de la derecha y concatenar la derecha al final de la izquierda, el orden resultante es exactamente `nodo → (subárbol izquierdo) → (subárbol derecho)`. Solo se reenlazan punteros, no se crean nodos, por eso el espacio extra es O(1).

## 3. Código de referencia

```ts
export function flatten(root: TreeNode | null): void {
  let cur = root;
  while (cur !== null) {
    if (cur.left !== null) {
      let pred = cur.left;
      while (pred.right !== null) pred = pred.right;
      pred.right = cur.right;
      cur.right = cur.left;
      cur.left = null;
    }
    cur = cur.right;
  }
}
```

## 4. Explicación línea por línea

1. **Línea 2**: `cur` es el nodo que se procesa; empieza en la raíz.
2. **Línea 3**: bucle sobre todos los nodos de la lista resultante; termina al llegar a `null`.
3. **Línea 4**: solo hay trabajo si el nodo tiene hijo izquierdo. Si no, basta avanzar.
4. **Línea 5**: `pred` empieza en la raíz del subárbol izquierdo.
5. **Línea 6**: baja por la rama derecha hasta el último nodo en preorden de ese subárbol (`pred`).
6. **Línea 7**: el subárbol derecho original se engancha al final del izquierdo.
7. **Línea 8**: el subárbol izquierdo pasa a ser el nuevo "siguiente" (`right`).
8. **Línea 9**: se elimina el enlace izquierdo, como exige el enunciado.
9. **Línea 11**: se avanza al siguiente nodo de la lista (ya reenlazado).

## 5. Paso a paso con ejemplo

Entrada: `root = [1,2,5,3,4,null,6]`. Árbol: 1 (izq 2, der 5); 2 (izq 3, der 4); 5 (der 6).

| Paso | `cur` | Acción | Estado relevante |
|---|---|---|---|
| 1 | 1 | Tiene izq 2. `pred` baja: 2 → 4 (sin derecha). `pred = 4`. | `4.right = 5`. |
| 2 | 1 | Mover izq a derecha. | `1.right = 2`, `1.left = null`. |
| 3 | 2 | Tiene izq 3. `pred = 3` (sin derecha). | `3.right = 4`. |
| 4 | 2 | Mover izq a derecha. | `2.right = 3`, `2.left = null`. |
| 5 | 3 | Sin izquierda. Avanza. | — |
| 6 | 4 | Sin izquierda. Avanza. | — |
| 7 | 5 | Sin izquierda. Avanza. | — |
| 8 | 6 | Sin izquierda y sin derecha. Fin. | Lista: 1→2→3→4→5→6. |

Resultado: `[1,null,2,null,3,null,4,null,5,null,6]`.

## 6. Complejidad

- **Tiempo**: O(n). Cada enlace de "encontrar predecesor" recorre una rama que luego deja de ser parte del árbol original; cada nodo se recorre una cantidad acotada de veces.
- **Espacio**: O(1) extra; solo punteros.
