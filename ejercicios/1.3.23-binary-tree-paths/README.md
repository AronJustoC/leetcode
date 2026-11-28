# 1.3.23. Binary Tree Paths

**Sección:** Trees  
**Código:** [solution.ts](solution.ts)

## Enunciado

257. Binary Tree Paths
Dificultad: Fácil

Dada la raíz `root` de un árbol binario, devuelve todos los caminos
raíz-hoja en cualquier orden. Cada camino se representa como una cadena
con los valores unidos por "->".

Una hoja es un nodo sin hijos.

Ejemplo 1:
  Input: root = [1,2,3,null,5]
  Output: ["1->2->5","1->3"]

Ejemplo 2:
  Input: root = [1]
  Output: ["1"]

Restricciones:
  - El número de nodos está en el rango [1, 100].
  - -100 <= Node.val <= 100

## Enfoque

DFS con la cadena acumulada; al llegar a una hoja se guarda el camino.

## Complejidad

O(n) tiempo, O(h) espacio + salida
