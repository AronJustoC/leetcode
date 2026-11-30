# 1.3.3 Inorder Traversal (LeetCode #94)

## 1. Planteamiento y premisa

Dada la raíz `root` de un árbol binario, devuelve los valores en inorden: izquierda, raíz, derecha.

- Nodos en `[0, 100]`, valores en `[-100, 100]`.
- Follow-up: versión iterativa.
- `TreeNode` está en `src/dataStructures/TreeNode.ts`.

## 2. Enfoque

Se baja siempre por la izquierda apilando los nodos; al no poder bajar más, se saca el tope (ese nodo ya tiene su izquierda procesada, así que se visita) y se pasa a su derecha, repitiendo el proceso.

Es la misma idea que la recursión, con la pila haciendo de llamadas.

## 3. Código de referencia

```ts
export function inorderTraversal(root: TreeNode | null): number[] {
  const result: number[] = [];
  const stack: TreeNode[] = [];
  let curr = root;
  while (curr || stack.length > 0) {
    while (curr) {
      stack.push(curr);
      curr = curr.left;
    }
    curr = stack.pop()!;
    result.push(curr.val);
    curr = curr.right;
  }
  return result;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma; devuelve los valores en inorden.
2. **Línea 2**: array de resultados.
3. **Línea 3**: pila de nodos pendientes de visitar.
4. **Línea 4**: `curr` es el nodo que se está explorando; empieza en la raíz.
5. **Línea 5**: continúa mientras haya un nodo actual o nodos pendientes en la pila.
6. **Línea 6**: bucle de descenso por la izquierda.
7. **Línea 7**: se apila el nodo; hay que visitarlo después de su izquierda.
8. **Línea 8**: se baja a su hijo izquierdo.
9. **Línea 9**: cierre del descenso; `curr` es `null`.
10. **Línea 10**: se saca el último nodo pendiente. Su izquierda ya se procesó.
11. **Línea 11**: se visita (paso "raíz" del inorden).
12. **Línea 12**: se pasa al subárbol derecho; el bucle exterior volverá a bajar por su izquierda.
13. **Línea 13**: cierre del bucle exterior.
14. **Línea 14**: se devuelve el resultado.

## 5. Paso a paso

Entrada: `root = [1,null,2,3]` (1.right = 2, 2.left = 3).

| Paso | `curr` | `stack` | `result` | Comentario |
|---|---|---|---|---|
| 0 | 1 | `[]` | `[]` | inicio |
| 1 | null | `[1]` | `[]` | apilar 1, bajar a su izquierda (null) |
| 2 | null | `[]` | `[1]` | pop 1, visitar, curr = 2 |
| 3 | null | `[2,3]` | `[1]` | apilar 2, bajar a 3, apilar 3 |
| 4 | null | `[2]` | `[1,3]` | pop 3, visitar; curr = 3.right = null |
| 5 | null | `[]` | `[1,3,2]` | pop 2, visitar; curr = 2.right = null; fin |

Salida: `[1,3,2]`.

## 6. Complejidad

- Tiempo: O(n), cada nodo se apila y se visita una vez.
- Espacio: O(h) en la pila (O(n) en el peor caso). Sin contar el array de salida.
