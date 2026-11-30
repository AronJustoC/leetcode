# 142. Linked List Cycle II

**Fuente:** [README](../../../ejercicios/1.2-linkedLists/1.2.6-linked-list-cycle-ii/README.md) · **Stub:** [solution.ts](../../../ejercicios/1.2-linkedLists/1.2.6-linked-list-cycle-ii/solution.ts)

## 1. Planteamiento y premisa

Dada la cabeza `head` de una lista enlazada, devolver el nodo donde empieza el ciclo, o `null` si no hay ciclo.

Premisas:

- No se puede modificar la lista.
- `pos` (índice de la cola enlazada) no se pasa como parámetro; sólo se usa internamente.
- Hay entre 0 y 10^4 nodos.
- Follow-up: resolverlo con memoria O(1).

## 2. Enfoque

Algoritmo de Floyd (tortuga y liebre), en dos fases:

1. **Detectar el encuentro.** `slow` avanza 1 paso y `fast` avanza 2. Si hay ciclo, ambos terminan encontrándose dentro de él. Si `fast` llega a `null`, no hay ciclo.
2. **Encontrar el inicio.** Se reinicia un puntero en `head` y se deja el otro en el punto de encuentro. Ambos avanzan de 1 en 1; se cruzan exactamente en el inicio del ciclo.

Por qué funciona: sea `a` la distancia de `head` al inicio del ciclo, `b` la distancia del inicio al encuentro y `L` la longitud del ciclo. Cuando se encuentran, `slow` recorrió `a + b` y `fast` `2(a + b)`, por tanto `a + b = kL`, es decir, `a = kL - b`. Desde el encuentro, avanzar `a` pasos lleva al inicio del ciclo, igual que avanzar `a` desde `head`.

## 3. Código de referencia

```ts
import { ListNode } from '../../../src/dataStructures/LinkedList';

export function detectCycle(head: ListNode | null): ListNode | null {
  let slow: ListNode | null = head;
  let fast: ListNode | null = head;

  while (fast !== null && fast.next !== null) {
    slow = slow!.next;
    fast = fast.next.next;

    if (slow === fast) {
      let entry: ListNode | null = head;
      while (entry !== slow) {
        entry = entry!.next;
        slow = slow!.next;
      }
      return entry;
    }
  }

  return null;
}
```

## 4. Explicación línea por línea

1. `import { ListNode } ...`: importa el tipo de nodo `{ val, next }`.
2. `export function detectCycle(head)`: firma pedida; recibe la cabeza o `null`.
3. `let slow = head;`: puntero lento (tortuga), empieza en la cabeza.
4. `let fast = head;`: puntero rápido (liebre), empieza en la cabeza.
5. `while (fast !== null && fast.next !== null)`: `fast` necesita dos saltos por iteración; si no puede dar el segundo, la lista termina y no hay ciclo.
6. `slow = slow!.next;`: la tortuga avanza 1. El `!` afirma que `slow` no es `null`, válido porque `fast` no es `null` y `slow` va por detrás de él.
7. `fast = fast.next.next;`: la liebre avanza 2. Es seguro por la condición del bucle.
8. `if (slow === fast)`: comparación por identidad de nodo, no por valor. Si coinciden, hay ciclo y están dentro de él.
9. `let entry = head;`: segundo puntero, en la cabeza, para la fase 2.
10. `while (entry !== slow)`: avanza hasta que ambos coincidan.
11. `entry = entry!.next;`: avanza 1 desde la cabeza.
12. `slow = slow!.next;`: avanza 1 desde el encuentro. Ambos avanzan a la misma velocidad.
13. `return entry;`: al cruzarse, `entry === slow` es el inicio del ciclo.
14. `return null;`: sale del bucle sin encuentro, por lo que no hay ciclo.

## 5. Paso a paso con el ejemplo

Lista: `3 → 2 → 0 → -4`, y `-4` apunta al nodo de índice 1 (valor `2`). Con nombres: `A=3 (i0)`, `B=2 (i1)`, `C=0 (i2)`, `D=-4 (i3)`, con `D.next = B`.

**Fase 1: detección**

Inicio: `slow = A`, `fast = A`.

| Paso | Movimiento | slow | fast | ¿slow === fast? |
|---|---|---|---|---|
| 1 | slow +1, fast +2 | B | C | no |
| 2 | slow +1, fast +2 (C→D→B) | C | B | no |
| 3 | slow +1, fast +2 (B→C→D) | D | D | **sí, encuentro en D** |

**Fase 2: inicio del ciclo**

Inicio: `entry = A` (cabeza), `slow = D` (encuentro).

| Paso | Movimiento | entry | slow | ¿entry === slow? |
|---|---|---|---|---|
| 1 | entry +1, slow +1 | B | B | **sí, devolver B** |

Resultado: nodo `B` (valor `2`, índice 1), el mismo que `pos = 1`.

## 6. Complejidad

- **Tiempo:** O(n). Fase 1 recorre como mucho n nodos; fase 2 recorre como mucho n nodos más.
- **Espacio:** O(1). Sólo dos o tres punteros, sin estructuras auxiliares ni modificar la lista.
