# Reverse Linked List (LeetCode #206)

Fuente: `/run/media/aron/32E46D85E46D4C63/leetcode/ejercicios/1.2-linkedLists/1.2.2-reverse-linked-list/README.md` y `/run/media/aron/32E46D85E46D4C63/leetcode/ejercicios/1.2-linkedLists/1.2.2-reverse-linked-list/solution.ts`

## 1. Planteamiento

- **Pide:** dado el `head` de una lista simplemente enlazada, invertir la lista y devolver la nueva cabeza.
- **Premisa:** cada nodo tiene `val` y `next`. Se invierten los punteros `next`, no los valores.
- **Restricciones (LeetCode):** entre 0 y 5000 nodos; `head` puede ser `null`.
- **Objetivo de la solución:** O(n) tiempo. El README pide O(1) espacio para la versión iterativa.

## 2. Enfoques

**Iterativo.** Se recorre la lista una vez y, en cada paso, el `next` del nodo actual apunta al nodo ya procesado (`temp`). Como cada nodo se reengancha en el momento de visitarlo, al terminar todos los punteros están invertidos. Solo se usan unas pocas variables, así que el espacio es O(1).

**Recursivo.** Se llega al último nodo, que pasa a ser la nueva cabeza. Al volver de la recursión, cada nodo hace que el siguiente apunte a él mismo (`head.next.next = head`) y rompe su propio `next`. Funciona porque cada llamada deja invertida la sublista que tiene debajo. El espacio es O(n) por la pila de llamadas.

## 3. Código de referencia

Copiado de `solution.ts` (líneas 22-38 y 45-53):

```ts
export function reverseList(head: ListNode | null): ListNode | null {
  if (head === null) {
    return null;
  } else if (head !== null && head.next === null) {
    return head;
  } else {
    let temp = null;
    let next_node = null;
    while (head !== null) {
      next_node = head.next;
      head.next = temp;
      temp = head;
      head = next_node;
    }
    return temp;
  }
}

export function reverseListRecursive(head: ListNode | null): ListNode | null {
  if (head === null || head.next === null) {
    return head;
  }
  const newHead = reverseListRecursive(head.next);
  head.next.next = head;
  head.next = null;
  return newHead;
}
```

## 4. Explicación línea por línea

### `reverseList` (iterativo)

1. **L23-24:** si `head` es `null` (lista vacía), devuelve `null`.
2. **L25-26:** si solo hay un nodo, no hay nada que invertir: devuelve `head`.
3. **L28:** `temp` guarda el nodo anterior ya invertido. Empieza en `null` porque el primer nodo debe terminar apuntando a `null`.
4. **L29:** `next_node` guarda temporalmente el siguiente nodo, para no perder el resto de la lista al cambiar `head.next`.
5. **L30:** recorre mientras queden nodos.
6. **L31:** guarda `head.next` en `next_node` antes de modificarlo.
7. **L32:** invierte el puntero: el nodo actual apunta al anterior (`temp`).
8. **L33:** `temp` avanza a `head`, que ya es el último nodo invertido.
9. **L34:** `head` avanza al nodo guardado en `next_node`.
10. **L36:** al salir del bucle, `temp` es el último nodo original, o sea la nueva cabeza.

Nota: el README dice "avanzar prev", pero en el código el nombre es `temp`. Es el mismo concepto.

### `reverseListRecursive` (recursivo)

1. **L46-48:** caso base. Si la lista está vacía o tiene un solo nodo, se devuelve `head` sin cambios. Ese nodo es la nueva cabeza.
2. **L49:** la llamada recursiva invierte toda la sublista desde `head.next`. Devuelve la nueva cabeza, que es el último nodo original.
3. **L50:** `head.next` es el nodo que está después de `head`. Su `next` pasa a ser `head`, así que el par queda invertido. Se necesita `head.next.next` porque aún no se ha tocado el nodo siguiente.
4. **L51:** `head` deja de apuntar al nodo siguiente y queda como nueva cola (`null`).
5. **L52:** propaga la nueva cabeza hacia arriba sin cambios.

## 5. Paso a paso con 1 → 2 → 3 → null

### Iterativo

Notación: `temp` es el nodo ya invertido (el "anterior"), `head` es el nodo actual, `next_node` es el siguiente guardado.

Estado inicial:

| Vuelta | `temp` | `head` | `next_node` | Lista invertida (lado de `temp`) | Pendiente (lado de `head`) |
|---|---|---|---|---|---|
| inicio | null | 1 | null | (vacía) | 1→2→3→null |

Vuelta 1:
- L31: `next_node = head.next` → `next_node = 2`
- L32: `head.next = temp` → `1.next = null`
- L33: `temp = head` → `temp = 1`
- L34: `head = next_node` → `head = 2`
- Resultado: `null←1` | pendiente `2→3→null`

Vuelta 2:
- L31: `next_node = 3`
- L32: `2.next = 1`
- L33: `temp = 2`
- L34: `head = 3`
- Resultado: `null←1←2` | pendiente `3→null`

Vuelta 3:
- L31: `next_node = null`
- L32: `3.next = 2`
- L33: `temp = 3`
- L34: `head = null`
- Resultado: `null←1←2←3` | pendiente vacío

Sale del bucle (`head === null`). L36 devuelve `temp = 3`.

**Resultado:** 3 → 2 → 1 → null

### Recursivo

Bajada (llamadas, sin tocar punteros todavía):

```
reverseListRecursive(1)  -> head=1, head.next=2 no es null, llama a (2)
  reverseListRecursive(2)  -> head=2, head.next=3 no es null, llama a (3)
    reverseListRecursive(3) -> head=3, head.next=null, BASE: devuelve 3
```

Subida (cada nivel invierte su par y devuelve `newHead = 3`):

```
Nivel (2): newHead = 3
  L50: 2.next.next = 2  ->  3.next = 2
  L51: 2.next = null    ->  2.next = null
  devuelve 3
  Estado: 1→2→null, 3→2 (3 ya apunta a 2)

Nivel (1): newHead = 3
  L50: 1.next.next = 1  ->  2.next = 1
  L51: 1.next = null    ->  1.next = null
  devuelve 3
  Estado: 3→2→1→null
```

**Resultado:** 3 → 2 → 1 → null

## 6. Complejidad

| Versión | Tiempo | Espacio | Motivo |
|---|---|---|---|
| Iterativo (`reverseList`) | O(n) | O(1) | Un recorrido y unas pocas variables |
| Recursivo (`reverseListRecursive`) | O(n) | O(n) | Una llamada por nodo en la pila |
