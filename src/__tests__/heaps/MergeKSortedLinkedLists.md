# 1.5.1. Merge K Sorted Linked Lists (LeetCode #23)

`solution.ts` es un stub (`throw new Error('Not implemented')`). El código de referencia está abajo.

## 1. Planteamiento y premisa

Se dan `k` listas enlazadas, cada una ordenada de menor a mayor. Hay que fusionarlas en una sola lista ordenada y devolver su cabeza.

Restricciones relevantes:
- `0 <= k <= 10^4`, `0 <= lists[i].length <= 500`.
- La suma de longitudes es `<= 10^4`, así que N total es pequeño.
- Valores en `[-10^4, 10^4]`.
- Casos vacíos: `lists = []` y `lists = [[]]` devuelven `null`.

## 2. Enfoque

Usar un **min-heap** que contiene un nodo por lista (el primero no consumido). En cada paso:
1. Sacar el nodo mínimo del heap y enlazarlo al final de la salida.
2. Si ese nodo tiene `next`, meter `next` en el heap.

Por qué funciona: el heap siempre contiene la cabeza de cada lista restante, así que el mínimo global de los elementos pendientes está en el tope. Cada lista aporta un solo candidato a la vez, por eso el heap nunca pasa de `k` elementos.

Se reutilizan los nodos existentes (solo cambia `next`), sin crear nodos nuevos.

## 3. Código de referencia

```ts
import { ListNode } from '../../dataStructures/LinkedList';

export function mergeKLists(lists: Array<ListNode | null>): ListNode | null {
  const heap: ListNode[] = [];

  const push = (node: ListNode): void => {
    heap.push(node);
    let i = heap.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (heap[parent].val <= heap[i].val) break;
      [heap[parent], heap[i]] = [heap[i], heap[parent]];
      i = parent;
    }
  };

  const pop = (): ListNode => {
    const top = heap[0];
    const last = heap.pop()!;
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < heap.length && heap[l].val < heap[m].val) m = l;
        if (r < heap.length && heap[r].val < heap[m].val) m = r;
        if (m === i) break;
        [heap[m], heap[i]] = [heap[i], heap[m]];
        i = m;
      }
    }
    return top;
  };

  for (const list of lists) if (list) push(list);

  const dummy = new ListNode();
  let tail = dummy;
  while (heap.length > 0) {
    const node = pop();
    tail.next = node;
    tail = node;
    if (node.next) push(node.next);
  }
  tail.next = null;
  return dummy.next;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: importa `ListNode` (`val`, `next`) desde la estructura compartida del repo.
2. **Línea 3**: firma. Recibe `k` cabezas (pueden ser `null`) y devuelve la cabeza de la lista fusionada.
3. **Línea 4**: `heap` es el arreglo que implementa el min-heap. Guarda nodos, comparados por `val`.
4. **Líneas 6-15**: `push` inserta al final y hace *sift-up*: intercambia con el padre mientras el padre sea mayor (líneas 8-13). Índice padre: `(i - 1) >> 1`.
5. **Líneas 17-35**: `pop` extrae el mínimo.
   - Línea 18: guarda la raíz (`top`).
   - Línea 19: quita el último elemento del arreglo.
   - Líneas 20-21: si queda algo, coloca ese último en la raíz.
   - Líneas 23-32: *sift-down*. Compara la raíz con hijos izquierdo (`2i+1`) y derecho (`2i+2`), y baja intercambiando con el menor hasta que el heap sea válido.
   - Línea 34: devuelve el mínimo extraído.
6. **Línea 37**: inserta la cabeza de cada lista no vacía. Las `null` se omiten, así que `[]` y `[[]]` quedan con heap vacío.
7. **Línea 39**: `dummy` es un nodo centinela para no tratar la primera inserción como caso especial.
8. **Línea 40**: `tail` apunta al último nodo ya enlazado en la salida.
9. **Líneas 41-46**: bucle principal mientras haya nodos en el heap.
   - Línea 42: extrae el mínimo global.
   - Línea 43: lo enlaza a la salida.
   - Línea 44: avanza `tail`.
   - Línea 45: si el nodo tiene sucesor, el sucesor entra al heap. Así la lista de origen sigue representada.
10. **Línea 47**: cierra la lista. El último nodo puede seguir apuntando a un `next` viejo, por eso se fuerza `null`.
11. **Línea 48**: devuelve `dummy.next`, la cabeza real.

## 5. Paso a paso con un ejemplo

Entrada: `lists = [[1,4,5],[1,3,4],[2,6]]`. Notación: `valor(Lx)` = nodo de la lista `x`. Salida parcial en `out`.

Estado inicial (líneas 37): heap = `[1(L0), 1(L1), 2(L2)]`, out = `[]`.

| Paso | Extraído (pop) | out | Empuja (`next`) | heap tras el paso |
|---|---|---|---|---|
| 1 | `1(L0)` | `1` | `4(L0)` | `[1(L1), 2(L2), 4(L0)]` |
| 2 | `1(L1)` | `1 1` | `3(L1)` | `[2(L2), 4(L0), 3(L1)]` |
| 3 | `2(L2)` | `1 1 2` | `6(L2)` | `[3(L1), 4(L0), 6(L2)]` |
| 4 | `3(L1)` | `1 1 2 3` | `4(L1)` | `[4(L0), 6(L2), 4(L1)]` |
| 5 | `4(L0)` | `1 1 2 3 4` | `5(L0)` | `[4(L1), 6(L2), 5(L0)]` |
| 6 | `4(L1)` | `1 1 2 3 4 4` | (ninguno) | `[5(L0), 6(L2)]` |
| 7 | `5(L0)` | `1 1 2 3 4 4 5` | (ninguno) | `[6(L2)]` |
| 8 | `6(L2)` | `1 1 2 3 4 4 5 6` | (ninguno) | `[]` |

Al terminar, línea 47 fija `null` tras el `6`, y línea 48 devuelve `1 -> 1 -> 2 -> 3 -> 4 -> 4 -> 5 -> 6`.

## 6. Complejidad

- **Tiempo: O(N log k)**. N = total de nodos. Cada nodo entra y sale del heap una vez, y cada operación del heap cuesta O(log k) porque el heap tiene como máximo `k` elementos.
- **Espacio: O(k)** extra para el heap. La salida reutiliza los nodos existentes, así que no suma O(N).
