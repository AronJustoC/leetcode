# 234. Palindrome Linked List

**Fuente:** [README del ejercicio](/run/media/aron/32E46D85E46D4C63/leetcode/ejercicios/1.2-linkedLists/1.2.7-palindrome-linked-list/README.md)
**Stub:** `/run/media/aron/32E46D85E46D4C63/leetcode/ejercicios/1.2-linkedLists/1.2.7-palindrome-linked-list/solution.ts` (sin implementar)
**Dificultad:** Fácil

## 1. Planteamiento y premisa

Dada la cabeza `head` de una lista enlazada simple, devolver `true` si la secuencia de valores es un palíndromo y `false` si no.

Premisas:

- Lista de 1 a 10^5 nodos, `0 <= Node.val <= 9`.
- Follow-up: resolver en O(n) tiempo y O(1) espacio.
- Una lista enlazada no permite acceso por índice, así que no se puede comparar `lista[i]` con `lista[n-1-i]`.

## 2. Enfoque

1. **Encontrar el medio** con dos punteros: `slow` avanza 1 nodo y `fast` avanza 2. Cuando `fast` llega al final, `slow` está en el medio.
2. **Invertir la segunda mitad** desde `slow` in situ.
3. **Comparar** la primera mitad (desde `head`) con la segunda invertida (desde `prev`), nodo a nodo. Si algún valor difiere, no es palíndromo.

Con números impares, el nodo central queda en la segunda mitad; no afecta la comparación porque el recorrido termina cuando se agota la mitad invertida.

## 3. Código de referencia

```ts
import { ListNode } from '../../../src/dataStructures/LinkedList';

export function isPalindrome(head: ListNode | null): boolean {
  // 1. Encontrar el medio: slow avanza 1, fast avanza 2
  let slow = head;
  let fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow!.next;
    fast = fast.next.next;
  }

  // 2. Invertir la segunda mitad (desde slow)
  let prev: ListNode | null = null;
  let curr: ListNode | null = slow;
  while (curr !== null) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }

  // 3. Comparar la primera mitad con la segunda invertida
  let left: ListNode | null = head;
  let right: ListNode | null = prev;
  while (right !== null) {
    if (left!.val !== right.val) return false;
    left = left!.next;
    right = right.next;
  }
  return true;
}
```

## 4. Explicación línea por línea

1. `import { ListNode } ...`: importa la clase del nodo desde la estructura compartida.
2. `export function isPalindrome(head) ...`: firma pedida; recibe la cabeza o `null`.
3. `let slow = head;`: puntero lento, empieza en la cabeza.
4. `let fast = head;`: puntero rápido, empieza en la cabeza.
5. `while (fast !== null && fast.next !== null) {`: sigue mientras `fast` pueda avanzar dos nodos.
6. `slow = slow!.next;`: `slow` avanza un nodo. El `!` indica a TypeScript que `slow` no es `null` aquí (siempre lo es si `fast` no lo es).
7. `fast = fast.next.next;`: `fast` avanza dos nodos.
8. `}`: al salir, `fast` es `null` (lista par) o el último nodo (impar), y `slow` está en el medio o justo después.
9. `let prev: ListNode | null = null;`: será la cabeza de la mitad invertida.
10. `let curr: ListNode | null = slow;`: recorre la segunda mitad desde el medio.
11. `while (curr !== null) {`: recorre hasta el final de la lista.
12. `const next = curr.next;`: guarda el siguiente antes de romper el enlace.
13. `curr.next = prev;`: invierte el enlace del nodo actual.
14. `prev = curr;`: el nodo actual pasa a ser la nueva cabeza invertida.
15. `curr = next;`: avanza al siguiente nodo original.
16. `}`: al terminar, `prev` apunta al último nodo original, que es la cabeza de la mitad invertida.
17. `let left = head;`: inicio de la primera mitad.
18. `let right = prev;`: inicio de la mitad invertida.
19. `while (right !== null) {`: la mitad invertida es la más corta (o igual), así que es la que marca el fin.
20. `if (left!.val !== right.val) return false;`: primera discrepancia, no es palíndromo. `left!` es seguro porque la primera mitad siempre tiene al menos tantos nodos como la invertida.
21. `left = left!.next;`: avanza la primera mitad.
22. `right = right.next;`: avanza la mitad invertida.
23. `}`: se agotó la mitad invertida sin discrepancias.
24. `return true;`: todos los pares coinciden.

Nota: el código deja la lista modificada (la segunda mitad queda invertida). El enunciado no pide restaurarla; si hiciera falta, habría que invertir de nuevo la segunda mitad antes de devolver el resultado.

## 5. Paso a paso

Notación: `s` = slow, `f` = fast, `p` = prev, `c` = curr (en la inversión), `L` = left, `R` = right (en la comparación).

### Ejemplo palíndromo: 1 → 2 → 2 → 1 (`true`)

Nodos: A(1) → B(2) → C(2) → D(1) → null

**Fase 1, buscar el medio**

| Paso | s | f | Acción |
|------|---|---|--------|
| Inicio | A | A | `fast` y `fast.next` no son null |
| 1 | B | C | `s` avanza 1, `f` avanza 2 |
| 2 | C | null | `f.next` = D, `f.next.next` = null, así que `f` = null y termina |

Resultado: `slow` = C (inicio de la segunda mitad: 2 → 1).

**Fase 2, invertir desde C**

| Paso | c | Acción | Estado de la mitad |
|------|---|--------|--------------------|
| Inicio | C | `p` = null | C → D → null |
| 1 | D | `C.next = null`, `p` = C | D → null; C → null |
| 2 | null | `D.next = C`, `p` = D | D → C → null |

Resultado: `prev` = D. Mitad invertida: D(1) → C(2).

**Fase 3, comparar**

| Paso | L | R | Comparación | Acción |
|------|---|---|-------------|--------|
| 1 | A(1) | D(1) | 1 = 1 | `L` = B, `R` = C |
| 2 | B(2) | C(2) | 2 = 2 | `L` = C, `R` = null |
| Fin | — | null | — | Sale del bucle |

Resultado: `true`.

### Ejemplo no palíndromo: 1 → 2 → 3 (`false`)

Nodos: A(1) → B(2) → C(3) → null

**Fase 1, buscar el medio**

| Paso | s | f | Acción |
|------|---|---|--------|
| Inicio | A | A | `fast.next` = B |
| 1 | B | C | `f.next` = C, así que `f` avanza a C |
| 2 | — | — | `f.next` = null, sale del bucle |

Resultado: `slow` = B (medio de la lista impar). Segunda mitad: B → C.

**Fase 2, invertir desde B**

| Paso | c | Acción | Estado de la mitad |
|------|---|--------|--------------------|
| Inicio | B | `p` = null | B → C → null |
| 1 | C | `B.next = null`, `p` = B | C → null; B → null |
| 2 | null | `C.next = B`, `p` = C | C → B → null |

Resultado: `prev` = C. Mitad invertida: C(3) → B(2).

**Fase 3, comparar**

| Paso | L | R | Comparación | Acción |
|------|---|---|-------------|--------|
| 1 | A(1) | C(3) | 1 ≠ 3 | `return false` |

Resultado: `false`. El fallo se detecta en el primer par, sin recorrer el resto.

## 6. Complejidad

- **Tiempo: O(n).** Búsqueda del medio: n/2 iteraciones. Inversión: n/2 iteraciones. Comparación: n/2 iteraciones. Total: aprox. 3 pasadas sobre la lista, que es O(n).
- **Espacio: O(1).** Solo se usan punteros fijos (`slow`, `fast`, `prev`, `curr`, `next`, `left`, `right`). No hay estructuras auxiliares proporcionales a n.
