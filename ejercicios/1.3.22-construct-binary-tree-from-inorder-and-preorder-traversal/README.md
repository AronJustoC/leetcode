# 1.3.22. Construct Binary Tree from Inorder and Preorder Traversal

**Sección:** Trees  
**Código:** [solution.ts](solution.ts)

## Enunciado

105. Construct Binary Tree from Preorder and Inorder Traversal
Dificultad: Media

Dados dos arreglos de enteros `preorder` e `inorder`, donde `preorder` es el
recorrido en preorden de un árbol binario e `inorder` es el recorrido inorden
del mismo árbol, construye y devuelve el árbol binario.

Ejemplo 1:
  Input: preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]
  Output: [3,9,20,null,null,15,7]

Ejemplo 2:
  Input: preorder = [-1], inorder = [-1]
  Output: [-1]

Restricciones:
  - 1 <= preorder.length <= 3000
  - inorder.length == preorder.length
  - -3000 <= preorder[i], inorder[i] <= 3000
  - preorder e inorder contienen valores únicos.
  - Cada valor de inorder también aparece en preorder.
  - Se garantiza que preorder es el recorrido en preorden del árbol.
  - Se garantiza que inorder es el recorrido inorden del árbol.

## Enfoque

El primer elemento de preorden es la raíz; su posición en inorden separa los subárboles izquierdo y derecho. Usar un mapa valor→índice.

## Complejidad

O(n) tiempo, O(n) espacio
