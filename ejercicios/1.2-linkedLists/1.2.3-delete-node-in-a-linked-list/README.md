# 1.2.3. Delete Node in a Linked List

**Sección:** Linked List  
**LeetCode:** [#237](https://leetcode.com/problems/delete-node-in-a-linked-list/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

237. Delete Node in a Linked List
Dificultad: Media

Hay una lista enlazada simple `head` y queremos eliminar un nodo `node` de ella.

Se te da el nodo a eliminar `node`. NO tendrás acceso al primer nodo `head`.

Todos los valores de la lista son únicos, y se garantiza que el nodo `node` no es el
último nodo de la lista.

Elimina el nodo dado. Ten en cuenta que por eliminar el nodo no nos referimos a quitarlo
de la memoria. Queremos decir:
  - El valor del nodo dado no debe existir en la lista enlazada.
  - El número de nodos de la lista debe disminuir en uno.
  - Todos los valores antes de `node` deben quedar en el mismo orden.
  - Todos los valores después de `node` deben quedar en el mismo orden.

La función no devuelve nada: modifica la lista in-place.

Ejemplo 1:
  Input: head = [4,5,1,9], node = 5
  Output: [4,1,9]
  Explicación: Se te da el segundo nodo con valor 5; la lista debe quedar 4 -> 1 -> 9.

Ejemplo 2:
  Input: head = [4,5,1,9], node = 1
  Output: [4,5,9]
  Explicación: Se te da el tercer nodo con valor 1; la lista debe quedar 4 -> 5 -> 9.

Restricciones:
  - El número de nodos está en el rango [2, 1000].
  - -1000 <= Node.val <= 1000
  - El valor de cada nodo es único.
  - El nodo a eliminar está en la lista y no es el nodo cola.

## Estructuras y funciones usadas

- `ListNode`: [../../src/dataStructures/LinkedList.ts](../../../src/dataStructures/LinkedList.ts)

```ts
export class ListNode {
  val: number;
  next: ListNode | null;

  constructor(val: number = 0, next: ListNode | null = null) {
    this.val = val;
    this.next = next;
  }
}
```


## Enfoque

No hay acceso al nodo anterior: copiar el valor del siguiente en el nodo actual y saltar el siguiente.

## Complejidad

O(1) tiempo, O(1) espacio
