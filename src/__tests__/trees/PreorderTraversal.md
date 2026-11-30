# 1.3.1 Preorder Traversal (LeetCode #144)

## 1. Planteamiento y premisa

Dada la raíz `root` de un árbol binario, devuelve los valores de los nodos en preorden: raíz, izquierda, derecha.

- Nodos en `[0, 100]`, valores en `[-100, 100]`.
- Follow-up: versión iterativa (la recursiva es trivial).
- `TreeNode` está en `src/dataStructures/TreeNode.ts`.

## 2. Enfoque

Usar una pila explícita. Se saca un nodo, se visita (se añade su valor) y se apilan sus hijos. Como la pila es LIFO, hay que apilar **derecha antes que izquierda** para que la izquierda se procese primero.

## 3. Código de referencia

```ts
export function preorderTraversal(root: TreeNode | null): number[] {
  const result: number[] = [];
  const stack: TreeNode[] = root ? [root] : [];
  while (stack.length > 0) {
    const node = stack.pop()!;
    result.push(node.val);
    if (node.right) stack.push(node.right);
    if (node.left) stack.push(node.left);
  }
  return result;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma; recibe la raíz (o `null`) y devuelve el array de valores.
2. **Línea 2**: `result` acumula los valores en orden de visita.
3. **Línea 3**: la pila arranca con la raíz; si el árbol está vacío, arranca vacía.
4. **Línea 4**: se repite mientras haya nodos pendientes.
5. **Línea 5**: `pop()` extrae el nodo en el tope. El `!` afirma que no es `undefined` porque la pila no está vacía.
6. **Línea 6**: se visita el nodo (raíz del subárbol) y se registra su valor. Es el paso "raíz" del preorden.
7. **Línea 7**: se apila la derecha primero; quedará debajo de la izquierda.
8. **Línea 8**: se apila la izquierda; se sacará antes que la derecha.
9. **Línea 9**: cierre del bucle.
10. **Línea 10**: se devuelve el resultado.

## 5. Paso a paso

Entrada: `root = [1,null,2,3]` (1.right = 2, 2.left = 3).

| Paso | Acción | `stack` (tope a la derecha) | `result` |
|---|---|---|---|
| 0 | inicio | `[1]` | `[]` |
| 1 | pop 1, visitar, apilar right=2 | `[2]` | `[1]` |
| 2 | pop 2, visitar, apilar left=3 | `[3]` | `[1,2]` |
| 3 | pop 3, visitar | `[]` | `[1,2,3]` |

Fin: `[1,2,3]`.

## 6. Complejidad

- Tiempo: O(n), cada nodo se visita una vez.
- Espacio: O(h) en la pila, donde h es la altura (O(n) en el peor caso de árbol degenerado). Sin contar el array de salida.
