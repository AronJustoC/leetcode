# 1.3.2 BST Iterator (LeetCode #173)

## 1. Planteamiento y premisa

Implementar la clase `BSTIterator` que recorre en inorden (ascendente) un BST:

- `constructor(root)`: inicializa sin recorrer todo el árbol.
- `hasNext()`: true si queda algún valor por devolver.
- `next()`: devuelve el siguiente valor en inorden (se asume que existe).

Restricciones: nodos en `[1, 10^5]`, hasta `10^5` llamadas. Follow-up: `next` y `hasNext` en O(1) amortizado con memoria O(h).

## 2. Enfoque

Simular el inorden de forma perezosa con una pila que contiene la cadena de nodos izquierdos pendientes.

- Al construir (y tras cada `next`), se apilan todos los nodos de la rama izquierda desde un nodo dado. El tope de la pila es el mínimo pendiente.
- `next()` saca el tope (ese es el siguiente valor en inorden) y apila la rama izquierda de su subárbol derecho, porque esos nodos son los siguientes en orden.

Así nunca se materializa el recorrido completo: la pila guarda como máximo h nodos.

## 3. Código de referencia

```ts
export class BSTIterator {
  private stack: TreeNode[] = [];

  constructor(root: TreeNode | null) {
    this.pushLeft(root);
  }

  next(): number {
    const node = this.stack.pop()!;
    this.pushLeft(node.right);
    return node.val;
  }

  hasNext(): boolean {
    return this.stack.length > 0;
  }

  private pushLeft(node: TreeNode | null): void {
    while (node) {
      this.stack.push(node);
      node = node.left;
    }
  }
}
```

## 4. Explicación línea por línea

1. **Línea 1**: clase exportada con la interfaz pedida.
2. **Línea 2**: la pila de nodos pendientes; empieza vacía.
3. **Línea 4**: el constructor recibe la raíz.
4. **Línea 5**: apila la rama izquierda completa; el tope será el menor valor del árbol.
5. **Línea 8**: `next()` devuelve el siguiente valor en inorden.
6. **Línea 9**: saca el nodo del tope; el `!` afirma que la pila no está vacía (se garantiza por las restricciones).
7. **Línea 10**: el subárbol derecho del nodo se procesa después de él; se apila su rama izquierda.
8. **Línea 11**: devuelve el valor del nodo extraído.
9. **Línea 14**: `hasNext()` es true mientras haya nodos pendientes.
10. **Línea 18**: `pushLeft` baja por la rama izquierda.
11. **Líneas 19-21**: apila cada nodo y avanza a su hijo izquierdo hasta `null`.

## 5. Paso a paso

Entrada: `root = [7,3,15,null,null,9,20]`.

| Operación | Acción | `stack` (tope a la derecha) | Devuelve |
|---|---|---|---|
| constructor | pushLeft(7): apila 7, luego 3 | `[7,3]` | - |
| next | pop 3; pushLeft(3.right = null) | `[7]` | 3 |
| next | pop 7; pushLeft(15): apila 15, luego 9 | `[15,9]` | 7 |
| hasNext | pila no vacía | `[15,9]` | true |
| next | pop 9; pushLeft(null) | `[15]` | 9 |
| next | pop 15; pushLeft(20): apila 20 | `[20]` | 15 |
| next | pop 20; pushLeft(null) | `[]` | 20 |
| hasNext | pila vacía | `[]` | false |

Salida: `3, 7, 9, 15, 20`, coincide con el inorden del ejemplo.

## 6. Complejidad

- `next()` y `hasNext()`: O(1) amortizado. Cada nodo entra y sale de la pila una vez en toda la vida del iterador; el constructor cuesta O(h).
- Espacio: O(h), donde h es la altura del árbol.
