# 1.2.10. Remove Duplicates from Sorted Linked List II

**Sección:** Linked List  
**Código:** [solution.ts](solution.ts)

## Enunciado

82. Remove Duplicates from Sorted List II
Dificultad: Media

Dada la cabeza `head` de una lista enlazada ordenada, elimina todos los nodos que tengan
números duplicados, dejando solo los números distintos de la lista original.
Devuelve la lista enlazada también ordenada.

Ejemplo 1:
  Input: head = [1,2,3,3,4,4,5]
  Output: [1,2,5]

Ejemplo 2:
  Input: head = [1,1,1,2,3]
  Output: [2,3]

Restricciones:
  - El número de nodos está en el rango [0, 300].
  - -100 <= Node.val <= 100
  - Se garantiza que la lista está ordenada en orden ascendente.

## Enfoque

Centinela y comparar con el nodo anterior; se eliminan todos los nodos de valores repetidos, no solo las copias.

## Complejidad

O(n) tiempo, O(1) espacio
