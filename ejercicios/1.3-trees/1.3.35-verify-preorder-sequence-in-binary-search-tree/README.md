# 1.3.35. Verify Preorder Sequence in Binary Search Tree

**Sección:** Trees  
**LeetCode:** [#255](https://leetcode.com/problems/verify-preorder-sequence-in-binary-search-tree/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

255. Verify Preorder Sequence in Binary Search Tree
Dificultad: Media

Dado un arreglo de enteros únicos `preorder`, devuelve true si es la
secuencia de recorrido en preorden correcta de un árbol binario de búsqueda.

Ejemplo 1:
  Input: preorder = [5,2,1,3,6]
  Output: true

Ejemplo 2:
  Input: preorder = [5,2,6,1,3]
  Output: false

Restricciones:
  - 1 <= preorder.length <= 10^4
  - 1 <= preorder[i] <= 10^4
  - Todos los elementos de preorder son únicos.

Follow-up: ¿Podrías hacerlo usando solo espacio constante?

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Pila y cota inferior: un valor menor que la cota es inválido; un valor mayor saca de la pila y sube la cota.

## Complejidad

O(n) tiempo, O(n) espacio
