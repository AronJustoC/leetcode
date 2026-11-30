# 82. Remove Duplicates from Sorted List II

**Fuente:** `ejercicios/1.2-linkedLists/1.2.10-remove-duplicates-from-sorted-linked-list-ii/`
**LeetCode:** [#82](https://leetcode.com/problems/remove-duplicates-from-sorted-linked-list-ii/)
**Dificultad:** Media

## 1. Planteamiento y premisa

Dada la cabeza `head` de una lista enlazada **ordenada ascendentemente**, elimina **todos** los nodos cuyo valor aparece más de una vez (no deja una copia: se borran todas). Devuelve la lista resultante.

Premisas:

- La lista puede estar vacía (`head = null`).
- Como está ordenada, los duplicados son siempre **contiguos**: basta comparar cada nodo con el siguiente.
- Puede cambiar la cabeza (si el primer valor está repetido), por eso se necesita un nodo centinela.

## 2. Enfoque

- **Nodo centinela (`dummy`)**: nodo ficticio que apunta a `head`. Evita un caso especial para cuando la cabeza real se elimina; el resultado es `dummy.next`.
- **Puntero `prev`**: último nodo que se **conserva**. Solo avanza cuando el nodo actual no está repetido.
- **Puntero `curr`**: nodo que se está examinando.
- Si `curr` tiene el mismo valor que `curr.next`, se recorre todo el grupo de ese valor y `prev.next` se enlaza al primer nodo distinto. Así se eliminan todas las copias de una vez.

## 3. Código de referencia

```ts
export function deleteDuplicates(head: ListNode | null): ListNode | null {
  const dummy = new ListNode(0, head);
  let prev: ListNode = dummy;
  let curr: ListNode | null = head;

  while (curr !== null) {
    if (curr.next !== null && curr.val === curr.next.val) {
      const dup = curr.val;
      while (curr !== null && curr.val === dup) {
        curr = curr.next;
      }
      prev.next = curr;
    } else {
      prev = curr;
      curr = curr.next;
    }
  }

  return dummy.next;
}
```

## 4. Explicación línea por línea

1. `export function deleteDuplicates(head: ListNode | null): ListNode | null {`: firma pedida por LeetCode; recibe la cabeza y devuelve la nueva cabeza.
2. `const dummy = new ListNode(0, head);`: crea el centinela con valor irrelevante (`0`) apuntando a `head`.
3. `let prev: ListNode = dummy;`: `prev` empieza en el centinela, así un borrado de la cabeza real queda cubierto.
4. `let curr: ListNode | null = head;`: `curr` empieza en el primer nodo real.
5. `while (curr !== null) {`: recorre hasta el final de la lista.
6. `if (curr.next !== null && curr.val === curr.next.val) {`: detecta inicio de un grupo repetido. La comprobación `curr.next !== null` evita leer `.val` de `null`.
7. `const dup = curr.val;`: guarda el valor repetido para saber cuándo termina el grupo.
8. `while (curr !== null && curr.val === dup) {`: avanza por todos los nodos con ese valor.
9. `curr = curr.next;`: pasa al siguiente nodo (descarta el actual).
10. `prev.next = curr;`: enlaza el último nodo conservado con el primer nodo de valor distinto (o `null`). Esto elimina todo el grupo.
11. `} else {`: el nodo actual es único.
12. `prev = curr;`: el nodo actual se conserva; pasa a ser el nuevo `prev`.
13. `curr = curr.next;`: avanza `curr`.
14. `}` (cierra `if/else`) y `}` (cierra `while`): fin del recorrido.
15. `return dummy.next;`: la cabeza real, que puede ser distinta de `head`.

## 5. Paso a paso: `1 → 2 → 3 → 3 → 4` (resultado `1 → 2 → 4`)

Notación: `D` = dummy, `P` = prev, `C` = curr.

| Paso | Acción | Estado de punteros |
|---|---|---|
| 0 | Inicio | `D → 1 → 2 → 3 → 3 → 4 → null`, `P = D`, `C = 1` |
| 1 | `C.val (1) ≠ C.next.val (2)` → else: conservar | `P = 1`, `C = 2` |
| 2 | `C.val (2) ≠ C.next.val (3)` → else: conservar | `P = 2`, `C = 3(a)` |
| 3 | `C.val (3) = C.next.val (3)` → grupo duplicado, `dup = 3` | `P = 2`, `C = 3(a)` |
| 4 | Bucle interno: `C = 3(a)`, val = 3 → avanzar | `C = 3(b)` |
| 5 | Bucle interno: `C = 3(b)`, val = 3 → avanzar | `C = 4` |
| 6 | Bucle interno: `C = 4`, val ≠ 3 → salir | `C = 4` |
| 7 | `P.next = C` | `2.next = 4`, `P = 2`, `C = 4` |
| 8 | `C = 4`, `C.next = null` → else: conservar | `P = 4`, `C = null` |
| 9 | `C === null` → fin del `while` | `P = 4` |
| 10 | `return D.next` | Resultado: `1 → 2 → 4` |

Se ven los nodos `3(a)` y `3(b)` como copias del mismo valor; ambos quedan fuera al enlazar `2.next = 4`.

## 6. Complejidad

- **Tiempo: O(n)**. Cada nodo se visita una vez en el bucle exterior o en el interior (los pasos 4 y 5 no se repiten).
- **Espacio: O(1)**. Solo se usan el centinela y tres punteros; no hay estructuras auxiliares.
