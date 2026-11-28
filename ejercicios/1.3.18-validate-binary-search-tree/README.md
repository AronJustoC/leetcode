# 1.3.18. Validate Binary Search Tree

**Sección:** Trees  
**Código:** [solution.ts](solution.ts)

## Enunciado

98. Validate Binary Search Tree
Dificultad: Media

Dada la raíz `root` de un árbol binario, determina si es un árbol binario
de búsqueda (BST) válido.

Un BST válido se define así:
  - El subárbol izquierdo de un nodo contiene solo nodos con claves
    estrictamente menores que la clave del nodo.
  - El subárbol derecho de un nodo contiene solo nodos con claves
    estrictamente mayores que la clave del nodo.
  - Ambos subárboles, izquierdo y derecho, también deben ser BSTs.

Ejemplo 1:
  Input: root = [2,1,3]
  Output: true

Ejemplo 2:
  Input: root = [5,1,4,null,null,3,6]
  Output: false
  Explicación: El valor de la raíz es 5 pero su hijo derecho es 4.

Restricciones:
  - El número de nodos está en el rango [1, 10^4].
  - -2^31 <= Node.val <= 2^31 - 1

## Enfoque

Recorrer con límites min y max que se propagan; cada nodo debe estar dentro de su rango.

## Complejidad

O(n) tiempo, O(h) espacio
