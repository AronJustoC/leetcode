# 146. LRU Cache

Fuente: `/run/media/aron/32E46D85E46D4C63/leetcode/ejercicios/1.11-design/1.11.1-lru-cache/README.md`

> Nota: `solution.ts` es un stub (`throw new Error('Not implemented')`). No se modificó. El código de referencia está abajo.

## 1. Planteamiento y premisa

Diseñar una caché LRU (Least Recently Used) con la clase `LRUCache`:

- `LRUCache(capacity)`: crea la caché con capacidad positiva.
- `get(key)`: devuelve el valor si existe, si no `-1`. Marca la clave como usada recientemente.
- `put(key, value)`: actualiza si existe; si no, inserta. Si se excede `capacity`, expulsa la clave usada menos recientemente.

Restricciones:

- `1 <= capacity <= 3000`, `0 <= key <= 10^4`, `0 <= value <= 10^5`.
- Máximo `2 * 10^5` llamadas a `get` y `put`.
- `get` y `put` en tiempo promedio O(1).

## 2. Enfoque

Combinar dos estructuras:

- **Mapa** (`key -> nodo`): localiza una clave en O(1).
- **Lista doblemente enlazada**: ordena las claves por uso. El frente es lo más reciente, el final es lo menos reciente.

Un nodo sirve a la vez para el mapa y la lista. Mover un nodo al frente, o quitar el último, se hace en O(1) porque la lista enlazada tiene punteros `prev` y `next` directos. Dos nodos centinela (`head` y `tail`) eliminan los casos borde (lista vacía, primer y último nodo).

Por qué funciona: la lista siempre está ordenada de más reciente a menos reciente. Cuando se excede la capacidad, el nodo justo antes de `tail` es el menos usado, y se expulsa sin buscarlo.

## 3. Código de referencia

```ts
class Node {
  key: number;
  value: number;
  prev: Node | null = null;
  next: Node | null = null;
  constructor(key: number, value: number) {
    this.key = key;
    this.value = value;
  }
}

export class LRUCache {
  private capacity: number;
  private map = new Map<number, Node>();
  private head = new Node(0, 0);
  private tail = new Node(0, 0);

  constructor(capacity: number) {
    this.capacity = capacity;
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  get(key: number): number {
    const node = this.map.get(key);
    if (!node) return -1;
    this.moveToFront(node);
    return node.value;
  }

  put(key: number, value: number): void {
    const existing = this.map.get(key);
    if (existing) {
      existing.value = value;
      this.moveToFront(existing);
      return;
    }
    const node = new Node(key, value);
    this.map.set(key, node);
    this.addAfterHead(node);
    if (this.map.size > this.capacity) {
      const lru = this.tail.prev!;
      this.remove(lru);
      this.map.delete(lru.key);
    }
  }

  private remove(node: Node): void {
    node.prev!.next = node.next;
    node.next!.prev = node.prev;
  }

  private addAfterHead(node: Node): void {
    node.prev = this.head;
    node.next = this.head.next;
    this.head.next!.prev = node;
    this.head.next = node;
  }

  private moveToFront(node: Node): void {
    this.remove(node);
    this.addAfterHead(node);
  }
}
```

## 4. Explicación línea por línea

Números de línea del bloque de código anterior.

1. `L1`: declara el nodo de la lista doble. Cada entrada de la caché es un nodo.
2. `L2`: `key`, para poder borrar la entrada del mapa al expulsar el nodo.
3. `L3`: `value`, el dato almacenado.
4. `L4`: `prev`, puntero al nodo anterior (más reciente). `null` por defecto.
5. `L5`: `next`, puntero al nodo siguiente (menos reciente).
6. `L6`–`L9`: el constructor solo guarda `key` y `value`. Los punteros se fijan después.
7. `L12`: `LRUCache` es la clase pública.
8. `L13`: `capacity`, límite de entradas.
9. `L14`: el mapa `key -> Node`, para acceso O(1).
10. `L15`: nodo centinela de inicio. Nunca guarda datos reales; solo facilita enlazar.
11. `L16`: nodo centinela de final. Igual que `head`.
12. `L18`–`L22`: el constructor guarda la capacidad y enlaza los centinelas: `head <-> tail`. La lista empieza vacía.
13. `L24`–`L29` (`get`): busca en el mapa. Si no existe (`L26`), devuelve `-1`. Si existe, lo mueve al frente (`L27`) porque acaba de usarse, y devuelve su valor (`L28`).
14. `L31`–`L46` (`put`): si la clave ya existe (`L33`), actualiza el valor (`L34`), la mueve al frente (`L35`) y sale (`L36`). Si es nueva, crea el nodo (`L38`), lo registra en el mapa (`L39`) y lo pone al frente (`L40`).
15. `L41`–`L45`: si el mapa supera la capacidad, el nodo menos reciente es `tail.prev` (`L42`). Se quita de la lista (`L43`) y del mapa (`L44`).
16. `L48`–`L51` (`remove`): desengancha el nodo. Su vecino anterior apunta al siguiente (`L49`) y el siguiente apunta al anterior (`L50`). El nodo queda fuera de la lista.
17. `L53`–`L58` (`addAfterHead`): inserta el nodo justo después de `head`. Se enlazan los cuatro punteros en este orden: `node.prev` (`L54`), `node.next` (`L55`), el anterior del antiguo primero (`L56`) y `head.next` (`L57`).
18. `L60`–`L63` (`moveToFront`): quitar y volver a insertar al frente. Es la operación de "uso reciente".

## 5. Paso a paso con ejemplo

Ejemplo del enunciado con `capacity = 2`. La lista se muestra de más reciente a menos reciente. `map` guarda las claves.

| Operación | Acción | Lista (frente → final) | map | Retorno |
|---|---|---|---|---|
| `new LRUCache(2)` | `head <-> tail` | vacía | `{}` | - |
| `put(1,1)` | nuevo nodo 1, al frente. size 1 ≤ 2 | `[1]` | `{1}` | null |
| `put(2,2)` | nuevo nodo 2, al frente. size 2 ≤ 2 | `[2, 1]` | `{1, 2}` | null |
| `get(1)` | encontrado; mover 1 al frente | `[1, 2]` | `{1, 2}` | 1 |
| `put(3,3)` | nuevo nodo 3, al frente. size 3 > 2: expulsar `tail.prev` = 2 | `[3, 1]` | `{1, 3}` | null |
| `get(2)` | no está en el mapa | `[3, 1]` | `{1, 3}` | -1 |
| `put(4,4)` | nuevo nodo 4, al frente. size 3 > 2: expulsar 1 | `[4, 3]` | `{3, 4}` | null |
| `get(1)` | no está (fue expulsado) | `[4, 3]` | `{3, 4}` | -1 |
| `get(3)` | encontrado; mover 3 al frente | `[3, 4]` | `{3, 4}` | 3 |
| `get(4)` | encontrado; mover 4 al frente | `[4, 3]` | `{3, 4}` | 4 |

Salida: `[null, null, null, 1, null, -1, null, -1, 3, 4]`, igual a la esperada.

## 6. Complejidad

- **Tiempo:** `get` y `put` son O(1) promedio. La búsqueda en el mapa es O(1) promedio, y los enlaces de la lista son O(1).
- **Espacio:** O(capacidad). Hay como máximo `capacity` nodos en la lista y `capacity` entradas en el mapa.
