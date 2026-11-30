# 1.3.38. Serialize and Deserialize Binary Tree

## 1. Planteamiento y premisa

Diseñar una clase `Codec` con dos métodos: `serialize(root)` convierte el árbol en una cadena, y `deserialize(data)` reconstruye el árbol original desde esa cadena. El formato es libre.

- Entrada: árbol con nodos en `[0, 10^4]`, valores en `[-1000, 1000]`.
- Uso: `deser.deserialize(ser.serialize(root))` debe reproducir el árbol.

Ejemplo: `root = [1,2,3,null,null,4,5]` → ida y vuelta sin cambios.

## 2. Enfoque

Preorden con marcador para los nulos:

- `serialize`: recorre en preorden. Cada nodo escribe su valor; cada hueco escribe `#`. Une los tokens con `,`.
- `deserialize`: divide la cadena en tokens y los consume en el mismo orden con recursión. Un token `#` devuelve `null`; un número crea un nodo y llama primero a la izquierda y luego a la derecha.

Por qué funciona: el preorden con marcadores de nulos es una codificación única. Dado el orden de tokens, la forma del árbol queda determinada: cada número abre un nodo y los hijos se consumen en orden izquierda, derecha.

## 3. Código de referencia

```ts
import { TreeNode } from '../../../src/dataStructures/TreeNode';

export class Codec {
  serialize(root: TreeNode | null): string {
    const parts: string[] = [];
    const walk = (node: TreeNode | null): void => {
      if (node === null) { parts.push('#'); return; }
      parts.push(String(node.val));
      walk(node.left);
      walk(node.right);
    };
    walk(root);
    return parts.join(',');
  }

  deserialize(data: string): TreeNode | null {
    const tokens = data === '' ? [] : data.split(',');
    let i = 0;
    const build = (): TreeNode | null => {
      const token = tokens[i++];
      if (token === '#' || token === undefined) return null;
      const node = new TreeNode(Number(token));
      node.left = build();
      node.right = build();
      return node;
    };
    return build();
  }
}
```

## 4. Explicación línea por línea

1. **Línea 1**: importa `TreeNode`.
2. **Línea 3**: clase `Codec`, sin estado entre llamadas (cada método es independiente).
3. **Línea 4**: `serialize` recibe la raíz y devuelve la cadena.
4. **Línea 5**: `parts` acumula los tokens en orden de preorden.
5. **Línea 6**: `walk` recorre el árbol en preorden.
6. **Línea 7**: un hueco se guarda como `#` y termina esa rama.
7. **Línea 8**: escribe el valor del nodo actual.
8. **Líneas 9-10**: recorre el hijo izquierdo y luego el derecho.
9. **Línea 12**: inicia el recorrido desde la raíz.
10. **Línea 13**: une los tokens con `,`.
11. **Línea 16**: `deserialize` recibe la cadena.
12. **Línea 17**: separa en tokens; una cadena vacía produce cero tokens (evita que `''.split(',')` genere un `''` que `Number` convertiría en `0`).
13. **Línea 18**: `i` es el cursor que avanza por los tokens.
14. **Línea 19**: `build` consume un token y construye el subárbol correspondiente.
15. **Línea 20**: lee el siguiente token y avanza el cursor.
16. **Línea 21**: `#` o token ausente → hueco, devuelve `null`.
17. **Línea 22**: crea el nodo con el valor numérico.
18. **Líneas 23-24**: construye el hijo izquierdo y después el derecho, en el mismo orden en que `serialize` los escribió.
19. **Línea 25**: devuelve el nodo ya completo.
20. **Línea 27**: inicia la construcción desde el primer token (la raíz).

## 5. Paso a paso con ejemplo

Entrada: `root = [1,2,3,null,null,4,5]`.

Serialize (preorden):

| Llamada `walk` | Token agregado | `parts` |
|---|---|---|
| `walk(1)` | `1` | `[1]` |
| `walk(2)` | `2` | `[1,2]` |
| `walk(null)` (izq de 2) | `#` | `[1,2,#]` |
| `walk(null)` (der de 2) | `#` | `[1,2,#,#]` |
| `walk(3)` | `3` | `[1,2,#,#,3]` |
| `walk(4)` | `4` | `[...,3,4]` |
| `walk(null)` ×2 bajo 4 | `#`, `#` | `[...,4,#,#]` |
| `walk(5)` | `5` | `[...,5]` |
| `walk(null)` ×2 bajo 5 | `#`, `#` | `[...,5,#,#]` |

Cadena: `1,2,#,#,3,4,#,#,5,#,#`.

Deserialize (cursor `i` sobre los tokens):

| Llamada `build` | `i` antes | Token | Acción |
|---|---|---|---|
| raíz | 0 | `1` | crea nodo 1, llama izq |
| izq de 1 | 1 | `2` | crea nodo 2, llama izq |
| izq de 2 | 2 | `#` | `null` |
| der de 2 | 3 | `#` | `null` |
| der de 1 | 4 | `3` | crea nodo 3, llama izq |
| izq de 3 | 5 | `4` | crea nodo 4 (dos hijos `#`) |
| der de 3 | 8 | `5` | crea nodo 5 (dos hijos `#`) |

Resultado: el mismo árbol `[1,2,3,null,null,4,5]`.

## 6. Complejidad

- Tiempo: O(n) en `serialize` y en `deserialize`. Cada nodo y cada marcador se procesan una vez.
- Espacio: O(n) para la cadena y los tokens; O(h) de recursión adicional.
