# 141. Linked List Cycle

**Fuente:** [README.md](/run/media/aron/32E46D85E46D4C63/leetcode/ejercicios/1.2-linkedLists/1.2.1-linked-list-cycle/README.md) · [solution.ts](/run/media/aron/32E46D85E46D4C63/leetcode/ejercicios/1.2-linkedLists/1.2.1-linked-list-cycle/solution.ts)
**Dificultad:** Fácil · **Sección:** Linked List

## 1. Planteamiento y premisa

Dado `head`, la cabeza de una lista enlazada, determinar si la lista tiene un ciclo: si algún nodo puede alcanzarse de nuevo siguiendo `next`.

- `pos` (índice al que apunta la cola) es solo interno; no se pasa como parámetro.
- Devolver `true` si hay ciclo, `false` si no.

Restricciones:

- Nodos en el rango `[0, 10^4]`.
- `-10^5 <= Node.val <= 10^5`.
- `pos` es `-1` o un índice válido.

Follow-up: resolverlo con memoria O(1).

## 2. Enfoque

Dos punteros (Floyd, "tortuga y liebre"):

- `lento` avanza 1 nodo por iteración.
- `rapido` avanza 2 nodos por iteración.

Si no hay ciclo, `rapido` llega a `null` y el bucle termina. Si hay ciclo, `rapido` entra al ciclo y, como avanza más rápido, da vueltas y alcanza a `lento`. Dentro del ciclo la distancia entre ambos se reduce en 1 por iteración, así que se encuentran en un número finito de pasos.

Sin estructuras extra (no hay `Set` de nodos visitados), por eso O(1) de espacio.

## 3. Código de referencia

```ts
export function hasCycle(head: ListNode | null): boolean {
  let lento = head;
  let rapido = head;

  while (rapido !== null && rapido.next !== null) {
    lento = lento?.next ?? null;
    rapido = rapido.next.next;

    if (lento === rapido) {
      return true;
    }
  }
  return false;
}
```

## 4. Explicación línea por línea

Líneas de `solution.ts`:

1. **Línea 49**: firma. Recibe `head: ListNode | null` y devuelve `boolean`.
2. **Línea 50**: `lento` empieza en `head`.
3. **Línea 51**: `rapido` empieza también en `head`.
4. **Línea 53**: condición del bucle. Se necesita que `rapido` no sea `null` (para leerlo) y que `rapido.next` no sea `null` (para poder saltar dos nodos con `rapido.next.next`). Si alguna falla, no hay ciclo.
5. **Línea 54**: `lento` avanza un nodo. `lento?.next ?? null` protege el tipo; en la práctica `lento` nunca es `null` aquí, porque va por detrás de `rapido`.
6. **Línea 55**: `rapido` avanza dos nodos.
7. **Línea 57**: comparación por referencia (`===`), no por valor. Dos nodos distintos con el mismo `val` no cuentan como encuentro.
8. **Línea 58**: si coinciden, hay ciclo. Se devuelve `true` de inmediato.
9. **Línea 61**: el bucle salió porque `rapido` llegó a `null`, es decir, la lista termina. No hay ciclo.

## 5. Paso a paso con ejemplos

### Caso A: con ciclo (`head = [3,2,0,-4]`, `pos = 1`)

Nodos: `A(3) → B(2) → C(0) → D(-4) → B` (la cola `D` apunta a `B`).

| Paso | Condición (línea 53) | Avance | `lento` | `rapido` | `lento === rapido` (línea 57) |
|------|----------------------|--------|---------|----------|-------------------------------|
| Inicio | — | — | A | A | — |
| 1 | `A ≠ null`, `A.next = B ≠ null` → entra | `lento = B`, `rapido = A.next.next = C` | B | C | No (B ≠ C) |
| 2 | `C ≠ null`, `C.next = D ≠ null` → entra | `lento = C`, `rapido = C.next.next = D.next = B` | C | B | No (C ≠ B) |
| 3 | `B ≠ null`, `B.next = C ≠ null` → entra | `lento = D`, `rapido = B.next.next = D` | D | D | **Sí → `return true`** |

### Caso B: sin ciclo (`head = [1,2]`, `pos = -1`)

Nodos: `A(1) → B(2) → null`.

| Paso | Condición (línea 53) | Avance | `lento` | `rapido` | `lento === rapido` |
|------|----------------------|--------|---------|----------|--------------------|
| Inicio | — | — | A | A | — |
| 1 | `A ≠ null`, `A.next = B ≠ null` → entra | `lento = B`, `rapido = A.next.next = B.next = null` | B | null | No |
| 2 | `rapido === null` → sale del bucle | — | B | null | — |

Línea 61: `return false`.

Caso borde: `head = null` o `head = [1]` sin ciclo. La condición falla de inmediato (`rapido` es `null`, o `rapido.next` es `null`), y se devuelve `false` sin entrar al bucle.

## 6. Complejidad

- **Tiempo:** O(n). `rapido` recorre la lista a 2 nodos por paso. Sin ciclo termina en ~n/2 pasos. Con ciclo, en el peor caso el encuentro ocurre tras recorrer el ciclo una vez, así que también es O(n).
- **Espacio:** O(1). Solo se usan dos referencias (`lento`, `rapido`).
