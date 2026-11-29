# 1.6.2. 2 Sum III - Data structure design

**Sección:** Arrays  
**LeetCode:** [#170](https://leetcode.com/problems/two-sum-iii-data-structure-design/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

170. Two Sum III - Data structure design
Dificultad: Easy

Diseña una estructura de datos que acepte un flujo de enteros y verifique si
contiene un par de enteros que sumen un valor particular.

Implementa la clase TwoSum:
  - TwoSum() Inicializa el objeto TwoSum con un arreglo inicialmente vacío.
  - void add(int number) Agrega `number` a la estructura de datos.
  - boolean find(int value) Devuelve true si existe algún par de números cuya
    suma sea igual a `value`; en caso contrario devuelve false.

Ejemplo 1:
  Input:
    ["TwoSum", "add", "add", "add", "find", "find"]
    [[], [1], [3], [5], [4], [7]]
  Output:
    [null, null, null, null, true, false]
  Explicación:
    TwoSum twoSum = new TwoSum();
    twoSum.add(1);   // [] --> [1]
    twoSum.add(3);   // [1] --> [1,3]
    twoSum.add(5);   // [1,3] --> [1,3,5]
    twoSum.find(4);  // 1 + 3 = 4, devuelve true
    twoSum.find(7);  // No hay dos enteros que sumen 7, devuelve false

Restricciones:
  - -10^5 <= number <= 10^5
  - -2^31 <= value <= 2^31 - 1
  - Se harán como máximo 10^4 llamadas a add y find.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Diseño con mapa de conteos: add es O(1); find recorre los valores buscando el complemento (distinto del mismo elemento).

## Complejidad

add O(1), find O(n) tiempo
