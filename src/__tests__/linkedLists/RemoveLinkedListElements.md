# 203. Remove Linked List Elements

**Ejercicio:** [1.2.8-remove-linked-list-elements](/run/media/aron/32E46D85E46D4C63/leetcode/ejercicios/1.2-linkedLists/1.2.8-remove-linked-list-elements/README.md)
**LeetCode:** https://leetcode.com/problems/remove-linked-list-elements/
**Dificultad:** Fácil

## 1. Planteamiento y premisa

Dada la cabeza `head` de una lista enlazada simple y un entero `val`, eliminar todos los nodos cuyo `val` sea igual a `val` y devolver la nueva cabeza.

Premisa clave: la cabeza también puede eliminarse. Si `head.val === val`, la nueva cabeza es otro nodo, y eso obliga a tratar ese caso aparte. Un nodo centinela evita ese caso especial.

Restricciones: hasta 10^4 nodos, `0 <= val <= 50`. La lista puede estar vacía (`head = null`) o quedar vacía tras eliminar todo.

## 2. Enfoque

- Crear un nodo centinela cuyo `next` apunte a `head`.
- Recorrer con un puntero `current` que siempre apunta al nodo **anterior** al que se evalúa.
- Si `current.next.val === val`, reenlazar `current.next` al siguiente-del-siguiente (el nodo queda fuera de la lista). `current` no avanza, porque el nuevo `current.next` también puede ser `val`.
- Si no coincide, avanzar `current`.
- Devolver `sentinel.next`.

## 3. Código de referencia

Ruta del archivo: `src/__tests__/linkedLists/RemoveLinkedListElements.md`. El import es relativo a esa ubicación.

```ts
import { ListNode } from '../../dataStructures/LinkedList';

export function removeElements(head: ListNode | null, val: number): ListNode | null {
  const sentinel = new ListNode(0, head);
  let current: ListNode = sentinel;

  while (current.next !== null) {
    if (current.next.val === val) {
      current.next = current.next.next;
    } else {
      current = current.next;
    }
  }

  return sentinel.next;
}
```

## 4. Explicación línea por línea

1. `import { ListNode } ...`: importa la clase de nodo `ListNode` (`val`, `next`).
2. `export function removeElements(...)`: firma pedida. Recibe `head` y `val` y devuelve la nueva cabeza o `null`.
3. `const sentinel = new ListNode(0, head);`: crea el nodo centinela con `next` apuntando a `head`. Su valor `0` es irrelevante porque nunca se compara.
4. `let current: ListNode = sentinel;`: `current` empieza en el centinela, es decir, en el nodo anterior a `head`.
5. `while (current.next !== null) {`: continúa mientras exista un nodo por evaluar después de `current`.
6. `if (current.next.val === val) {`: comprueba si el siguiente nodo debe eliminarse.
7. `current.next = current.next.next;`: reenlaza `current` por encima del nodo con `val`. Ese nodo deja de estar referenciado y el recolector de basura lo libera.
8. `} else {`: el siguiente nodo se conserva.
9. `current = current.next;`: avanza `current` solo cuando no hubo eliminación. Si se eliminó, `current` se queda para revisar el nuevo `current.next`.
10. `}` y `}`: cierran el `else` y el `while`.
11. `return sentinel.next;`: devuelve la nueva cabeza. Si todos los nodos se eliminaron, `sentinel.next` es `null`.

## 5. Paso a paso: 1 → 2 → 6 → 3, quitando `val = 6`

Estado inicial. `S` es el centinela, `current = S`.

```
S → 1 → 2 → 6 → 3 → null
current = S
```

**Paso 1.** `current.next` es `1`, y `1 !== 6`, así que se avanza.
```
S → 1 → 2 → 6 → 3 → null
    ↑ current
```

**Paso 2.** `current.next` es `2`, y `2 !== 6`, así que se avanza.
```
S → 1 → 2 → 6 → 3 → null
        ↑ current
```

**Paso 3.** `current.next` es `6`, y `6 === 6`. Se ejecuta `current.next = current.next.next`, es decir, `2.next = 3`. `current` no se mueve.
```
S → 1 → 2 ─────→ 3 → null      (6 queda desconectado)
        ↑ current
```

**Paso 4.** `current.next` es ahora `3`, y `3 !== 6`, así que se avanza.
```
S → 1 → 2 → 3 → null
            ↑ current
```

**Paso 5.** `current.next` es `null`. Termina el `while`.
```
S → 1 → 2 → 3 → null
            ↑ current
```

Resultado: `sentinel.next` es `1`, así que la salida es `1 → 2 → 3 → null`.

## 6. Complejidad

- **Tiempo:** O(n). Cada nodo se visita una vez. Las eliminaciones son O(1) porque se reenlaza un puntero.
- **Espacio:** O(1). Solo se usan el centinela y `current`. No se crean nodos adicionales. El nodo eliminado no se copia.
