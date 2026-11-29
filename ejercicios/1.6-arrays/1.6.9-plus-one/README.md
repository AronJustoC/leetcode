# 1.6.9. Plus One

**Sección:** Arrays  
**LeetCode:** [#66](https://leetcode.com/problems/plus-one/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

66. Plus One
Dificultad: Easy

Se te da un entero grande representado como un arreglo de enteros `digits`,
donde cada digits[i] es el i-ésimo dígito del entero. Los dígitos están ordenados
del más significativo al menos significativo, de izquierda a derecha. El entero
grande no contiene ceros a la izquierda.

Incrementa el entero grande en uno y devuelve el arreglo de dígitos resultante.

Ejemplo 1:
  Input: digits = [1,2,3]
  Output: [1,2,4]
  Explicación: El arreglo representa el entero 123.
    Incrementando en uno da 123 + 1 = 124. Por lo tanto el resultado es [1,2,4].

Ejemplo 2:
  Input: digits = [4,3,2,1]
  Output: [4,3,2,2]
  Explicación: El arreglo representa el entero 4321.
    Incrementando en uno da 4321 + 1 = 4322. Por lo tanto el resultado es [4,3,2,2].

Ejemplo 3:
  Input: digits = [9]
  Output: [1,0]
  Explicación: El arreglo representa el entero 9.
    Incrementando en uno da 9 + 1 = 10. Por lo tanto el resultado es [1,0].

Restricciones:
  - 1 <= digits.length <= 100
  - 0 <= digits[i] <= 9
  - digits no contiene ceros a la izquierda.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Recorrer desde el final propagando el acarreo; si queda acarreo al inicio, insertar un 1.

## Complejidad

O(n) tiempo, O(n) espacio peor caso
