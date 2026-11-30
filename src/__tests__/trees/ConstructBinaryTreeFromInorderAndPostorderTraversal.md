# 1.3.28. Construct Binary Tree from Inorder and Postorder Traversal (LeetCode #106)

## 1. Planteamiento y premisa

Dados los recorridos `inorder` y `postorder` de un mismo árbol binario (valores únicos, longitud hasta 3000), reconstruir el árbol y devolver la raíz. Se garantiza que ambos arreglos son válidos.

## 2. Enfoque

Simétrico al ejercicio 1.3.22, pero con postorden:
- El último elemento de `postorder` es la raíz del subárbol actual.
- Se recorre `postorder` de atrás hacia adelante. El orden inverso de postorden es "raíz, derecha, izquierda", así que el subárbol derecho se construye antes que el izquierdo.
- En `inorder`, la posición de la raíz separa izquierda y derecha, como en el caso anterior.

Por qué funciona: postorden invertido empieza en la raíz y luego lista la derecha antes que la izquierda, en el orden correcto para consumir el puntero.

## 3. Código de referencia

```ts
export function buildTree(inorder: number[], postorder: number[]): TreeNode | null {
  const indexOf = new Map<number, number>();
  inorder.forEach((v, i) => indexOf.set(v, i));
  let post = postorder.length - 1;
  const build = (lo: number, hi: number): TreeNode | null => {
    if (lo > hi) return null;
    const val = postorder[post--];
    const mid = indexOf.get(val)!;
    const node = new TreeNode(val);
    node.right = build(mid + 1, hi);
    node.left = build(lo, mid - 1);
    return node;
  };
  return build(0, inorder.length - 1);
}
```

## 4. Explicación línea por línea

1. **Línea 2**: mapa valor a índice en `inorder`.
2. **Línea 3**: llena el mapa en una pasada.
3. **Línea 4**: `post` apunta al último elemento de `postorder`, la raíz actual.
4. **Línea 5**: `build(lo, hi)` construye el subárbol cuyo inorden es `inorder[lo..hi]`.
5. **Línea 6**: rango vacío: subárbol `null`.
6. **Línea 7**: la raíz es el elemento actual de `postorder`; `post--` retrocede para la siguiente llamada.
7. **Línea 8**: posición de la raíz en inorden.
8. **Línea 9**: crea el nodo.
9. **Línea 10**: primero el subárbol derecho, que en postorden invertido viene antes.
10. **Línea 11**: después el izquierdo, con el rango `[lo, mid-1]`.
11. **Línea 14**: construye desde el rango completo.

## 5. Paso a paso con ejemplo

Entrada: `inorder = [9,3,15,20,7]`, `postorder = [9,15,7,20,3]`.

| Llamada | Rango inorden | `post` antes | `val` | `mid` | Nodo |
|---|---|---|---|---|---|
| build(0,4) | [9,3,15,20,7] | 4 | 3 | 1 | raíz 3 |
| build(2,4) (derecha de 3) | [15,20,7] | 3 | 20 | 3 | der de 3 = 20 |
| build(4,4) (derecha de 20) | [7] | 2 | 7 | 4 | der de 20 = 7 |
| build(2,2) (izquierda de 20) | [15] | 1 | 15 | 2 | izq de 20 = 15 |
| build(0,0) (izquierda de 3) | [9] | 0 | 9 | 0 | izq de 3 = 9 |

Resultado: `3(9, 20(15, 7))`, es decir `[3,9,20,null,null,15,7]`.

## 6. Complejidad

- **Tiempo**: O(n). Un nodo por elemento; búsquedas en el mapa en O(1).
- **Espacio**: O(n) para el mapa y los nodos; O(h) de pila de recursión.
