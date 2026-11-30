# 1.3.30. Sum Root to Leaf Numbers (LeetCode #129)

## 1. Planteamiento y premisa

Dado un árbol binario (1 a 1000 nodos) cuyos valores son dígitos del 0 al 9, cada camino raíz-hoja forma un número (por ejemplo 1→2→3 es 123). Devolver la suma de todos esos números. Profundidad máxima 10; el resultado cabe en 32 bits.

## 2. Enfoque

DFS acumulando el número parcial: al bajar a un hijo, `num = num·10 + valor`. Al llegar a una hoja, devolver el número completo. En los nodos internos, devolver la suma de lo que devuelven los hijos.

Por qué funciona: el número de un camino se construye dígito a dígito al bajar, igual que se lee; la suma de todos los caminos es la suma de las hojas, y la recursión la agrega.

## 3. Código de referencia

```ts
export function sumNumbers(root: TreeNode | null): number {
  const dfs = (node: TreeNode | null, prefix: number): number => {
    if (node === null) return 0;
    const num = prefix * 10 + node.val;
    if (node.left === null && node.right === null) return num;
    return dfs(node.left, num) + dfs(node.right, num);
  };
  return dfs(root, 0);
}
```

## 4. Explicación línea por línea

1. **Línea 2**: `prefix` es el número formado por los dígitos hasta el padre.
2. **Línea 3**: subárbol vacío aporta 0.
3. **Línea 4**: añade el dígito del nodo al número parcial.
4. **Línea 5**: en una hoja, el camino está completo; se devuelve su número.
5. **Línea 6**: en un nodo interno, la suma es la de sus dos subárboles, cada uno con el número actual como prefijo.
6. **Línea 8**: se empieza con prefijo 0 para que la raíz sea el primer dígito.

## 5. Paso a paso con ejemplo

Entrada: `root = [4,9,0,5,1]`. Árbol: 4 (izq 9, der 0); 9 (izq 5, der 1).

| Llamada | `prefix` | `num` | ¿Hoja? | Devuelve |
|---|---|---|---|---|
| dfs(4, 0) | 0 | 4 | no | dfs(9,4) + dfs(0,4) |
| dfs(9, 4) | 4 | 49 | no | dfs(5,49) + dfs(1,49) |
| dfs(5, 49) | 49 | 495 | sí | 495 |
| dfs(1, 49) | 49 | 491 | sí | 491 |
| dfs(0, 4) | 4 | 40 | sí | 40 |

Suma: 495 + 491 + 40 = **1026**.

## 6. Complejidad

- **Tiempo**: O(n). Cada nodo se visita una vez.
- **Espacio**: O(h) por la pila de recursión (h ≤ 10 por las restricciones).
