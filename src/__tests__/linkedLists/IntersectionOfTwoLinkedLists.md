# Intersection of Two Linked Lists (LeetCode #160)

## 1. Planteamiento y premisa

Dadas las cabezas `headA` y `headB` de dos listas enlazadas simples, devuelve el primer nodo que comparten, o `null` si no comparten ninguno.

- La intersección se compara por **referencia** (`===` sobre el objeto nodo), no por `val`. Dos nodos con el mismo valor pueden ser distintos.
- Tras la intersección, las listas comparten la cola: una vez que se cruzan, siguen igual hasta el final.
- No hay ciclos. Las listas no se modifican.

## 2. Enfoque

Dos punteros, `a` desde `headA` y `b` desde `headB`, avanzan un nodo por iteración. Cuando un puntero llega a `null`, salta a la cabeza de la otra lista.

Por qué funciona: cada puntero recorre `pre_A + c + pre_B` nodos, donde `pre_X` es la parte de la lista X antes de la intersección y `c` la cola compartida. Ambos recorren la misma cantidad de nodos, así que se encuentran en el primer nodo compartido, o ambos en `null` si no hay intersección.

## 3. Código de referencia

```ts
import { ListNode } from '../../../src/dataStructures/LinkedList';

export function getIntersectionNode(headA: ListNode | null, headB: ListNode | null): ListNode | null {
  let a = headA;
  let b = headB;
  while (a !== b) {
    a = a === null ? headB : a.next;
    b = b === null ? headA : b.next;
  }
  return a;
}
```

## 4. Explicación línea por línea

1. `import { ListNode } ...`: tipo del nodo (`val`, `next`).
2. `export function getIntersectionNode(...)`: firma; devuelve el nodo compartido o `null`.
3. `let a = headA;`: puntero que recorre A.
4. `let b = headB;`: puntero que recorre B.
5. `while (a !== b)`: se detiene cuando ambos apuntan al mismo nodo (compartido) o ambos son `null` (sin intersección). Con `a === b === null` el bucle termina y se devuelve `null`.
6. `a = a === null ? headB : a.next;`: si `a` llegó al final de A, salta a la cabeza de B; si no, avanza.
7. `b = b === null ? headA : b.next;`: simétrico para B.
8. `return a;`: si salió por coincidencia, `a` es el nodo compartido; si salió con ambos en `null`, es `null`.

Nota: las asignaciones de las líneas 6 y 7 usan el valor anterior de cada puntero, así que el orden entre ellas no importa.

## 5. Paso a paso

### Caso A: con cruce

- `A = 1 → 2 → 8 → 3`
- `B = 4 → 8 → 3`
- Nodo compartido: `8` (y su cola `3`). En A el `8` es el 3.º nodo; en B es el 2.º.

| Paso | `a` | `b` | `a === b`? |
|------|-----|-----|------------|
| 0 | `1` (A) | `4` (B) | no |
| 1 | `2` (A) | `8` (B) | no |
| 2 | `8` (A) | `3` (B) | no |
| 3 | `3` (A) | `null` (fin de B) | no |
| 4 | `null` (fin de A) | `1` (salta a headA) | no |
| 5 | `4` (salta a headB) | `2` (A) | no |
| 6 | `8` (B) | `8` (A) | **sí**, devuelve `8` |

Ambos punteros llegan al mismo objeto `8` en el paso 6. Cada uno recorrió 2 + 1 (pre-intersección) + 2 (cola `8`, `3`) nodos, más un paso a `null`.

### Caso B: sin cruce

- `A = 2 → 6 → 4`
- `B = 1 → 5`

| Paso | `a` | `b` | `a === b`? |
|------|-----|-----|------------|
| 0 | `2` (A) | `1` (B) | no |
| 1 | `6` (A) | `5` (B) | no |
| 2 | `4` (A) | `null` (fin de B) | no |
| 3 | `null` (fin de A) | `2` (salta a headA) | no |
| 4 | `1` (salta a headB) | `6` (A) | no |
| 5 | `5` (B) | `4` (A) | no |
| 6 | `null` | `null` | **sí**, devuelve `null` |

Sin nodos compartidos, ambos punteros recorren `m + n` nodos y llegan a `null` a la vez.

## 6. Complejidad

- **Tiempo:** O(m + n). Cada puntero recorre a lo sumo `m + n` nodos antes de coincidir o llegar a `null`.
- **Espacio:** O(1). Solo dos punteros.
