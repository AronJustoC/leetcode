# 1.3.33. Inorder Successor in BST

## 1. Planteamiento y premisa

Dada la raíz de un BST y un nodo `p` del mismo árbol, devolver su sucesor inorden: el nodo con la clave más pequeña mayor que `p.val`. Si no existe, `null`.

- Entrada: `root: TreeNode | null`, `p: TreeNode | null`. Nodos en `[1, 10^4]`, valores únicos.
- Salida: `TreeNode | null`.
- Restricción útil: el árbol es BST, así que la propiedad de orden permite descartar mitades.

Ejemplo: `root = [2,1,3], p = 1` → nodo `2`.

## 2. Enfoque

Descenso desde la raíz guardando un candidato. Si `node.val > p.val`, `node` es mayor que `p` y podría ser el sucesor, así que se guarda y se busca algo más pequeño yendo a la izquierda. Si `node.val <= p.val`, el sucesor no puede estar en la rama izquierda ni en `node`, así que se va a la derecha.

Por qué funciona: en un BST el orden inorden es el orden de valores. El último nodo mayor que `p` que se encuentra en el descenso es el más pequeño de esos mayores, es decir, el sucesor.

## 3. Código de referencia

```ts
import { TreeNode } from '../../../src/dataStructures/TreeNode';

export function inorderSuccessor(root: TreeNode | null, p: TreeNode | null): TreeNode | null {
  let node = root;
  let successor: TreeNode | null = null;
  while (node !== null && p !== null) {
    if (node.val > p.val) {
      successor = node;
      node = node.left;
    } else {
      node = node.right;
    }
  }
  return successor;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: importa `TreeNode`.
2. **Línea 3**: firma exportada; recibe la raíz y el nodo `p`.
3. **Línea 4**: `node` es el cursor del descenso, empieza en la raíz.
4. **Línea 5**: `successor` guarda el mejor candidato hasta ahora; `null` si no hay ninguno.
5. **Línea 6**: continúa mientras haya nodo y `p` exista (protege contra `null`).
6. **Línea 7**: `node` es mayor que `p`, así que es candidato válido.
7. **Línea 8**: reemplaza el candidato; siempre es más pequeño que el anterior porque se bajó por la izquierda.
8. **Línea 9**: busca un valor aún menor (mayor que `p`) en el subárbol izquierdo.
9. **Línea 10**: `node.val <= p.val`; el sucesor no está aquí ni a la izquierda.
10. **Línea 11**: sigue por la derecha.
11. **Línea 14**: devuelve el último candidato encontrado.

## 5. Paso a paso con ejemplo

Entrada: `root = [5,3,6,2,4,null,null,1]`, `p = 4`. El inorden es `1,2,3,4,5,6`, así que el sucesor esperado es `5`.

| Paso | `node` | `node.val > 4`? | Acción | `successor` |
|---|---|---|---|---|
| 1 | 5 | sí | guardar 5, ir a izq. | 5 |
| 2 | 3 | no | ir a der. | 5 |
| 3 | 4 | no (4 > 4 falso) | ir a der. | 5 |
| 4 | `null` | - | termina | 5 |

Resultado: `5`. Con `p = 6` el mismo recorrido nunca guarda candidato y devuelve `null`.

## 6. Complejidad

- Tiempo: O(h), donde h es la altura del BST. O(log n) si está balanceado, O(n) en el peor caso.
- Espacio: O(1). Solo cursores iterativos.
