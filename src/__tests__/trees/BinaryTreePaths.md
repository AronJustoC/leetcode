# 1.3.23. Binary Tree Paths (LeetCode #257)

## 1. Planteamiento y premisa

Dada la raíz `root` de un árbol binario (1 a 100 nodos), devolver todos los caminos raíz-hoja como cadenas de valores unidos por `"->"`. Una hoja es un nodo sin hijos. El orden de salida es libre.

## 2. Enfoque

DFS (recorrido en profundidad). Se pasa como argumento la cadena acumulada del camino hasta el nodo actual. Al llegar a una hoja, la cadena es un camino completo y se guarda.

Por qué funciona: cada camino raíz-hoja es exactamente una secuencia de llamadas recursivas desde la raíz hasta una hoja; la cadena se construye a medida que se baja.

## 3. Código de referencia

```ts
export function binaryTreePaths(root: TreeNode | null): string[] {
  const paths: string[] = [];
  const dfs = (node: TreeNode, prefix: string): void => {
    const path = prefix + String(node.val);
    if (node.left === null && node.right === null) {
      paths.push(path);
      return;
    }
    if (node.left !== null) dfs(node.left, path + '->');
    if (node.right !== null) dfs(node.right, path + '->');
  };
  if (root !== null) dfs(root, '');
  return paths;
}
```

## 4. Explicación línea por línea

1. **Línea 2**: acumulador de resultados.
2. **Línea 3**: `dfs` recibe el nodo y el prefijo (el camino hasta el padre, sin el nodo).
3. **Línea 4**: el camino hasta este nodo es el prefijo más su valor.
4. **Línea 5**: condición de hoja.
5. **Línea 6**: se guarda el camino completo.
6. **Línea 7**: se corta la rama; no hay más hijos.
7. **Línea 9**: si hay hijo izquierdo, se baja con el camino actual más `"->"`.
8. **Línea 10**: igual para el hijo derecho.
9. **Línea 12**: si el árbol no está vacío, se inicia con prefijo vacío (así la raíz no lleva `"->"` delante).
10. **Línea 13**: se devuelven los caminos.

## 5. Paso a paso con ejemplo

Entrada: `root = [1,2,3,null,5]`. Árbol: 1 (izq 2, der 3); 2 (der 5).

| Llamada | `prefix` | `path` | ¿Hoja? | Acción |
|---|---|---|---|---|
| dfs(1, "") | "" | "1" | no | baja a izq y der |
| dfs(2, "1->") | "1->" | "1->2" | no | solo hijo derecho |
| dfs(5, "1->2->") | "1->2->" | "1->2->5" | sí | push "1->2->5" |
| dfs(3, "1->") | "1->" | "1->3" | sí | push "1->3" |

Resultado: `["1->2->5", "1->3"]`.

## 6. Complejidad

- **Tiempo**: O(n) visitas. Cada nodo construye una cadena de longitud proporcional a su profundidad, así que el costo real de construir cadenas es O(n·h).
- **Espacio**: O(h) de pila de recursión, más la salida. Con un acumulador mutable (push/pop) el espacio auxiliar baja a O(h) sin copias de cadenas.
