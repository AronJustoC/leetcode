# 1.2.4. Merge Two Sorted Lists (LeetCode #21)

Fuente: `/run/media/aron/32E46D85E46D4C63/leetcode/ejercicios/1.2-linkedLists/1.2.4-merge-two-sorted-lists/README.md`

## 1. Planteamiento y premisa

Dadas las cabezas de dos listas enlazadas ordenadas en orden no decreciente, `list1` y `list2`, devolver la cabeza de una única lista ordenada formada **empalmando los nodos existentes** (no se crean nodos nuevos).

- Rango de nodos por lista: [0, 50].
- Valores: -100 a 100.
- Casos borde: alguna lista vacía, ambas vacías.

Premisa clave: como ambas listas ya están ordenadas, el menor de los dos nodos cabeza es siempre el siguiente elemento válido de la salida.

## 2. Enfoque

- **Nodo centinela** (`centinela`): nodo ficticio que evita tratar por separado la creación de la cabeza resultante. Al final se devuelve `centinela.next`.
- **Puntero de cola** (`cola`): apunta al último nodo ya colocado en el resultado. Cada nodo elegido se enlaza con `cola.next` y `cola` avanza.
- Mientras ambas listas tengan nodos, se elige el menor (`a.val <= b.val` toma `a`, en caso de empate se prioriza `list1`).
- Cuando una lista se agota, el resto de la otra ya está ordenado, así que se enlaza completo de una vez.

## 3. Código de referencia

```ts
import { ListNode } from '../../../src/dataStructures/LinkedList';

export function mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode | null {
  const centinela = new ListNode(0);
  let cola = centinela;
  let a = list1;
  let b = list2;

  while (a !== null && b !== null) {
    if (a.val <= b.val) {
      cola.next = a;
      a = a.next;
    } else {
      cola.next = b;
      b = b.next;
    }
    cola = cola.next;
  }

  cola.next = a !== null ? a : b;
  return centinela.next;
}
```

## 4. Explicación línea por línea

1. `import { ListNode } ...`: importa la clase de nodo `{ val, next }` del proyecto.
2. `export function mergeTwoLists(...)`: firma pedida por LeetCode; recibe dos cabezas (o `null`) y devuelve la cabeza del resultado.
3. `const centinela = new ListNode(0);`: crea el nodo ficticio. Su valor (`0`) no importa porque nunca se devuelve.
4. `let cola = centinela;`: el puntero de cola empieza en el centinela, que es el "último nodo" antes de cualquier elemento real.
5. `let a = list1;`: copia de la referencia a la cabeza de `list1`. Se reasigna sin tocar la variable original del parámetro.
6. `let b = list2;`: lo mismo para `list2`.
7. `while (a !== null && b !== null) {`: itera mientras ambas listas tengan nodos pendientes.
8. `if (a.val <= b.val) {`: compara los valores de los nodos cabeza; `<=` hace la fusión estable (en empates sale primero el nodo de `list1`).
9. `cola.next = a;`: enlaza el nodo `a` al final del resultado.
10. `a = a.next;`: avanza `a` al siguiente nodo de `list1`. Se lee `a.next` después de enlazar `a`, y enlazar no modifica `a.next`, así que es seguro.
11. `} else {`: caso `b.val < a.val`.
12. `cola.next = b;`: enlaza el nodo `b` al resultado.
13. `b = b.next;`: avanza `b` al siguiente nodo de `list2`.
14. `}`: fin del if/else.
15. `cola = cola.next;`: mueve la cola al nodo recién enlazado (que es `a` o `b`, el elegido).
16. `}`: fin del while.
17. `cola.next = a !== null ? a : b;`: al salir del bucle, como mucho una lista tiene nodos. Se enlaza el resto completo (si ambas son `null`, se enlaza `null`).
18. `return centinela.next;`: la cabeza real del resultado es el siguiente al centinela. Si ambas entradas son `null`, devuelve `null`.

## 5. Paso a paso

### Caso A: `list1 = 1→2→4`, `list2 = 1→3→4`

Notación: `C` = centinela, `cola` = último nodo colocado.

| Paso | `a` (list1) | `b` (list2) | Comparación | Acción | `cola` después | Resultado parcial |
|---|---|---|---|---|---|---|
| 0 | 1 | 1 | - | inicio | `C` | `C` |
| 1 | 1 | 1 | `1 <= 1` sí | `C.next = a(1)`; `a = 2` | `1` (de list1) | `1` |
| 2 | 2 | 1 | `2 <= 1` no | `cola.next = b(1)`; `b = 3` | `1` (de list2) | `1→1` |
| 3 | 2 | 3 | `2 <= 3` sí | `cola.next = a(2)`; `a = 4` | `2` | `1→1→2` |
| 4 | 4 | 3 | `4 <= 3` no | `cola.next = b(3)`; `b = 4` | `3` | `1→1→2→3` |
| 5 | 4 | 4 | `4 <= 4` sí | `cola.next = a(4)`; `a = null` | `4` (de list1) | `1→1→2→3→4` |
| fin | `null` | 4 | bucle termina (`a` nulo) | `cola.next = b` (4 de list2) | `4` (de list2) | `1→1→2→3→4→4` |

Resultado: `C.next` → `1→1→2→3→4→4`.

### Caso B: `list1 = 1→3→4`, `list2 = 1→2→4`

| Paso | `a` (list1) | `b` (list2) | Comparación | Acción | `cola` después | Resultado parcial |
|---|---|---|---|---|---|---|
| 0 | 1 | 1 | - | inicio | `C` | `C` |
| 1 | 1 | 1 | `1 <= 1` sí | `C.next = a(1)`; `a = 3` | `1` (de list1) | `1` |
| 2 | 3 | 1 | `3 <= 1` no | `cola.next = b(1)`; `b = 2` | `1` (de list2) | `1→1` |
| 3 | 3 | 2 | `3 <= 2` no | `cola.next = b(2)`; `b = 4` | `2` | `1→1→2` |
| 4 | 3 | 4 | `3 <= 4` sí | `cola.next = a(3)`; `a = 4` | `3` | `1→1→2→3` |
| 5 | 4 | 4 | `4 <= 4` sí | `cola.next = a(4)`; `a = null` | `4` (de list1) | `1→1→2→3→4` |
| fin | `null` | 4 | bucle termina | `cola.next = b` (4 de list2) | `4` (de list2) | `1→1→2→3→4→4` |

Resultado: `1→1→2→3→4→4`.

## 6. Complejidad

- **Tiempo:** O(n + m), donde n y m son las longitudes de `list1` y `list2`. Cada nodo se visita una vez en el bucle o en el enlace final.
- **Espacio:** O(1) adicional. Solo se usan el centinela y punteros; los nodos se reenlazan en sitio, sin crear nodos nuevos (el único nodo extra es el centinela).
