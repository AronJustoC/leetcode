# 1.3.7 Postorder Traversal (LeetCode #145)

## 1. Planteamiento y premisa

Dada la raíz `root` de un árbol binario, devuelve los valores en postorden: izquierda, derecha, raíz.

- Nodos en `[0, 100]`, valores en `[-100, 100]`.
- Follow-up: versión iterativa.

## 2. Enfoque

Postorden es el reverso de "raíz, derecha, izquierda". Ese orden es muy fácil de hacer con pila (igual que el preorden, pero apilando izquierda antes que derecha). Basta con invertir el resultado al final.

## 3. Código de referencia

```ts
export function postorderTraversal(root: TreeNode | null): number[] {
  const result: number[] = [];
  const stack: TreeNode[] = root ? [root] : [];
  while (stack.length > 0) {
    const node = stack.pop()!;
    result.push(node.val);
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  return result.reverse();
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma; devuelve los valores en postorden.
2. **Línea 2**: array de salida, aún en orden inverso.
3. **Línea 3**: la pila arranca con la raíz, o vacía si el árbol está vacío.
4. **Línea 4**: bucle mientras haya nodos.
5. **Línea 5**: extrae el tope; el `!` es válido porque la pila no está vacía.
6. **Línea 6**: visita el nodo. Se registra antes que sus hijos, por eso el resultado queda invertido.
7. **Línea 7**: apila la izquierda primero; saldrá después.
8. **Línea 8**: apila la derecha, que sale antes que la izquierda.
9. **Línea 9**: cierre del bucle.
10. **Línea 10**: invierte para pasar de "raíz, derecha, izquierda" a "izquierda, derecha, raíz".

## 5. Paso a paso

Entrada: `root = [1,null,2,3]` (1.right = 2, 2.left = 3).

| Paso | Acción | `stack` | `result` |
|---|---|---|---|
| 0 | inicio | `[1]` | `[]` |
| 1 | pop 1, visitar; left null, push right 2 | `[2]` | `[1]` |
| 2 | pop 2, visitar; push left 3 | `[3]` | `[1,2]` |
| 3 | pop 3, visitar | `[]` | `[1,2,3]` |
| 4 | reverse | - | `[3,2,1]` |

Salida: `[3,2,1]`.

## 6. Complejidad

- Tiempo: O(n).
- Espacio: O(h) en la pila (O(n) en el peor caso), más el `reverse` in-place sobre el array de salida.
