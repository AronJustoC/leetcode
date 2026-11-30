# 1.3.22. Construct Binary Tree from Inorder and Preorder Traversal (LeetCode #105)

## 1. Planteamiento y premisa

Dados dos arreglos `preorder` e `inorder` del mismo árbol binario, reconstruir y devolver el árbol.
- Valores únicos.
- `preorder` y `inorder` son recorridos válidos de un mismo árbol (no hay que validar).
- Longitud entre 1 y 3000.

## 2. Enfoque

- El primer elemento de `preorder` es siempre la raíz del subárbol actual.
- En `inorder`, todo lo que está a la izquierda de la raíz pertenece al subárbol izquierdo, y todo lo que está a la derecha, al derecho.
- Con un mapa `valor → índice` en `inorder` se localiza la raíz en O(1).
- Un puntero `pre` avanza por `preorder` en el orden en que se crean los nodos (raíz, luego izquierda, luego derecha), que coincide con el orden de preorden.

Por qué funciona: preorden entrega raíces en el orden correcto de construcción (padre antes que hijos), e inorden delimita los rangos de cada subárbol.

## 3. Código de referencia

```ts
export function buildTree(preorder: number[], inorder: number[]): TreeNode | null {
  const indexOf = new Map<number, number>();
  inorder.forEach((v, i) => indexOf.set(v, i));
  let pre = 0;
  const build = (lo: number, hi: number): TreeNode | null => {
    if (lo > hi) return null;
    const val = preorder[pre++];
    const mid = indexOf.get(val)!;
    const node = new TreeNode(val);
    node.left = build(lo, mid - 1);
    node.right = build(mid + 1, hi);
    return node;
  };
  return build(0, inorder.length - 1);
}
```

## 4. Explicación línea por línea

1. **Línea 2**: mapa de valor a posición en `inorder` para localizar la raíz en O(1).
2. **Línea 3**: llena el mapa recorriendo `inorder` una vez.
3. **Línea 4**: `pre` es el índice del siguiente valor de `preorder` que corresponde a una raíz.
4. **Línea 5**: `build(lo, hi)` construye el subárbol cuyo inorden ocupa `inorder[lo..hi]`.
5. **Línea 6**: rango vacío significa subárbol vacío: `null`.
6. **Línea 7**: la siguiente raíz en preorden es `preorder[pre]`; se consume con `pre++`.
7. **Línea 8**: posición de esa raíz dentro del inorden del rango.
8. **Línea 9**: crea el nodo.
9. **Línea 10**: el subárbol izquierdo ocupa `[lo, mid-1]` en inorden. Se construye antes que el derecho porque preorden lista primero la izquierda.
10. **Línea 11**: el subárbol derecho ocupa `[mid+1, hi]`.
11. **Línea 14**: se construye todo el árbol desde el rango completo.

## 5. Paso a paso con ejemplo

Entrada: `preorder = [3,9,20,15,7]`, `inorder = [9,3,15,20,7]`.
Mapa: `9→0, 3→1, 15→2, 20→3, 7→4`.

| Llamada | Rango inorden | `val` (pre) | `mid` | Nodo creado |
|---|---|---|---|---|
| build(0,4) | [9,3,15,20,7] | 3 (pre=0→1) | 1 | raíz 3 |
| build(0,0) | [9] | 9 (pre=1→2) | 0 | izq de 3 = 9 |
| build(0,-1) | vacío | — | — | null (izq de 9) |
| build(1,0) | vacío | — | — | null (der de 9) |
| build(2,4) | [15,20,7] | 20 (pre=2→3) | 3 | der de 3 = 20 |
| build(2,2) | [15] | 15 (pre=3→4) | 2 | izq de 20 = 15 |
| build(4,4) | [7] | 7 (pre=4→5) | 4 | der de 20 = 7 |

Resultado: `3(9, 20(15, 7))`, es decir `[3,9,20,null,null,15,7]`.

## 6. Complejidad

- **Tiempo**: O(n). Cada nodo se crea una vez; las búsquedas en el mapa son O(1).
- **Espacio**: O(n) para el mapa y los nodos; la pila de recursión es O(h), con h ≤ n.
