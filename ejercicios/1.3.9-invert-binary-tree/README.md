# 1.3.9. Invert Binary Tree

**Sección:** Trees  
**Código:** [solution.ts](solution.ts)

## Enunciado

226. Invert Binary Tree
Dificultad: Fácil

Dada la raíz `root` de un árbol binario, inviértelo (espéjalo) y devuelve su raíz.

Ejemplo 1:
  Input: root = [4,2,7,1,3,6,9]
  Output: [4,7,2,9,6,3,1]

Ejemplo 2:
  Input: root = [2,1,3]
  Output: [2,3,1]

Ejemplo 3:
  Input: root = []
  Output: []

Restricciones:
  - El número de nodos está en el rango [0, 100].
  - -100 <= Node.val <= 100

## Enfoque

Intercambiar hijos izquierdo y derecho en cada nodo, recursivamente.

## Complejidad

O(n) tiempo, O(h) espacio
