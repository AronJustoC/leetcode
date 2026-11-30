# 1.3.29. Binary Tree Right Side View (LeetCode #199)

## 1. Planteamiento y premisa

Dada la raíz de un árbol binario (0 a 100 nodos), devolver los valores visibles desde la derecha, de arriba hacia abajo. Un nodo es visible si es el último de su nivel visto de izquierda a derecha.

## 2. Enfoque

BFS por niveles, igual que el recorrido por niveles normal, pero de cada nivel solo se guarda el último nodo.

Por qué funciona: visto desde la derecha, en cada nivel solo se ve el nodo más a la derecha de ese nivel, y BFS da los niveles en orden de arriba hacia abajo.

## 3. Código de referencia

```ts
export function rightSideView(root: TreeNode | null): number[] {
  const view: number[] = [];
  let level: TreeNode[] = root === null ? [] : [root];
  while (level.length > 0) {
    view.push(level[level.length - 1].val);
    const next: TreeNode[] = [];
    for (const node of level) {
      if (node.left !== null) next.push(node.left);
      if (node.right !== null) next.push(node.right);
    }
    level = next;
  }
  return view;
}
```

## 4. Explicación línea por línea

1. **Línea 2**: resultado: un valor por nivel.
2. **Línea 3**: nivel actual; vacío si el árbol es vacío.
3. **Línea 4**: mientras queden niveles.
4. **Línea 5**: el último elemento del nivel es el más a la derecha; se guarda.
5. **Línea 6**: frontera del siguiente nivel.
6. **Línea 7**: recorre el nivel de izquierda a derecha.
7. **Línea 8**: encola el hijo izquierdo si existe.
8. **Línea 9**: encola el hijo derecho si existe.
9. **Línea 11**: pasa al siguiente nivel.
10. **Línea 13**: devuelve la vista.

## 5. Paso a paso con ejemplo

Entrada: `root = [1,2,3,null,5,null,4]`. Árbol: 1 (izq 2, der 3); 2 (der 5); 3 (der 4).

| Nivel | `level` | Visto (último) | `next` |
|---|---|---|---|
| 0 | [1] | 1 | [2,3] |
| 1 | [2,3] | 3 | [5,4] |
| 2 | [5,4] | 4 | [] |

Resultado: `[1,3,4]`.

## 6. Complejidad

- **Tiempo**: O(n). Cada nodo se encola y desencola una vez.
- **Espacio**: O(w), con w el ancho máximo del árbol, que en el peor caso es O(n).
