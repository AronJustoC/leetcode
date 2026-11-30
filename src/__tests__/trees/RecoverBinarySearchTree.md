# 1.3.24. Recover Binary Search Tree (LeetCode #99)

## 1. Planteamiento y premisa

Dada la raíz de un BST (2 a 1000 nodos) en el que exactamente dos nodos tienen sus valores intercambiados, restaurar el árbol in-place sin cambiar su estructura. No devuelve nada. Valores en el rango de `int32`. Follow-up: O(1) de espacio.

## 2. Enfoque

El recorrido inorden de un BST válido es estrictamente creciente. Al intercambiar dos valores, aparecen en el inorden una o dos "bajadas" (un valor menor que el anterior):
- Si los dos nodos son vecinos en el inorden, hay una sola bajada.
- Si no, hay dos bajadas. El primer nodo de la primera bajada es el primer error; el nodo de la última bajada es el segundo.

Regla: `first` es el nodo de la primera bajada (el mayor del par); `second` es el nodo de la última bajada (el menor del par). Luego se intercambian sus valores.

Por qué funciona: en un inorden corregido, los dos nodos desordenados son exactamente los que rompen la monotonía; intercambiar sus valores la restaura.

## 3. Código de referencia

```ts
export function recoverTree(root: TreeNode | null): void {
  let first = null as TreeNode | null;
  let second = null as TreeNode | null;
  let prev: TreeNode | null = null;
  const inorder = (node: TreeNode | null): void => {
    if (node === null) return;
    inorder(node.left);
    if (prev !== null && prev.val > node.val) {
      if (first === null) first = prev;
      second = node;
    }
    prev = node;
    inorder(node.right);
  };
  inorder(root);
  if (first !== null && second !== null) {
    const t = first.val;
    first.val = second.val;
    second.val = t;
  }
}
```

## 4. Explicación línea por línea

1. **Línea 2**: primer nodo desordenado (mayor del primer par incorrecto).
2. **Línea 3**: segundo nodo desordenado (último nodo de la última bajada).
3. **Línea 4**: último nodo visitado en el inorden.
4. **Línea 5**: inorden recursivo.
5. **Línea 6**: caso base, subárbol vacío.
6. **Línea 7**: visitar el subárbol izquierdo primero (orden inorden).
7. **Línea 8**: si el nodo anterior tiene valor mayor, hay una bajada.
8. **Línea 9**: solo la primera bajada fija `first`.
9. **Línea 10**: cada bajada actualiza `second`; la última queda guardada.
10. **Línea 12**: avanza el "anterior".
11. **Línea 13**: visitar el subárbol derecho.
12. **Línea 15**: un único recorrido inorden detecta todo.
13. **Línea 16-19**: intercambio de valores (no de nodos), así la estructura no cambia.

## 5. Paso a paso con ejemplo

Entrada: `root = [3,1,4,null,null,2]`. Árbol: 3 (izq 1, der 4); 4 (izq 2). Valores 2 y 3 están intercambiados (el correcto sería 2 en la raíz y 3 en la hoja).

Inorden visitado: `1, 3, 2, 4`.

| Visita | `prev` | Valor actual | ¿Bajada? | `first` | `second` |
|---|---|---|---|---|---|
| 1 | null | 1 | no | null | null |
| 3 | 1 | 3 | no (1 < 3) | null | null |
| 2 | 3 | 2 | sí (3 > 2) | 3 | 2 |
| 4 | 2 | 4 | no | 3 | 2 |

Intercambio de `first` (3) y `second` (2): la raíz pasa a valer 2 y el nodo derecho pasa a valer 3.
Resultado: `[2,1,4,null,null,3]`.

## 6. Complejidad

- **Tiempo**: O(n), un recorrido inorden.
- **Espacio**: O(h) por la pila de recursión. El follow-up O(1) se resolvería con recorrido Morris (no incluido aquí).
