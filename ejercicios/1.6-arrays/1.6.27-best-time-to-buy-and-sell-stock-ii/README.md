# 1.6.27. Best Time to Buy and Sell Stock II

**Sección:** Arrays  
**LeetCode:** [#122](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

122. Best Time to Buy and Sell Stock II
Dificultad: Medium

Se te da un arreglo de enteros `prices` donde prices[i] es el precio de una
acción dada en el i-ésimo día.

Cada día puedes decidir comprar y/o vender la acción. Solo puedes tener como
máximo una acción a la vez. Sin embargo, puedes comprarla y venderla
inmediatamente el mismo día.

Encuentra y devuelve la ganancia máxima que puedes lograr.

Ejemplo 1:
  Input: prices = [7,1,5,3,6,4]
  Output: 7
  Explicación: Compra el día 2 (precio = 1) y vende el día 3 (precio = 5),
    ganancia = 5-1 = 4. Luego compra el día 4 (precio = 3) y vende el día 5
    (precio = 6), ganancia = 6-3 = 3. La ganancia total es 4 + 3 = 7.

Ejemplo 2:
  Input: prices = [1,2,3,4,5]
  Output: 4
  Explicación: Compra el día 1 (precio = 1) y vende el día 5 (precio = 5),
    ganancia = 5-1 = 4. La ganancia total es 4.

Ejemplo 3:
  Input: prices = [7,6,4,3,1]
  Output: 0
  Explicación: No hay forma de obtener una ganancia positiva, así que nunca
    compramos la acción para lograr la ganancia máxima de 0.

Restricciones:
  - 1 <= prices.length <= 3 * 10^4
  - 0 <= prices[i] <= 10^4

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Greedy: sumar cada subida día a día.

## Complejidad

O(n) tiempo, O(1) espacio
