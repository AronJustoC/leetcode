# 1.3.4. Symmetric Tree

**Sección:** Trees  
**Código:** [solution.ts](solution.ts)

## Enunciado

101. Symmetric Tree
Dificultad: Fácil

Dada la raíz `root` de un árbol binario, comprueba si es un espejo de sí
mismo (es decir, simétrico alrededor de su centro).

Ejemplo 1:
  Input: root = [1,2,2,3,4,4,3]
  Output: true

Ejemplo 2:
  Input: root = [1,2,2,null,3,null,3]
  Output: false

Restricciones:
  - El número de nodos está en el rango [1, 1000].
  - -100 <= Node.val <= 100

Follow-up: ¿Puedes resolverlo tanto de forma recursiva como iterativa?

## Enfoque

Comparar izquierda con derecha en espejo: left.left con right.right y left.right con right.left.

## Complejidad

O(n) tiempo, O(h) espacio
