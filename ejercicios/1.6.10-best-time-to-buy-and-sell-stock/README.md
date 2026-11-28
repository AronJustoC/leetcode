# 1.6.10. Best Time to Buy and Sell Stock

**Sección:** Arrays  
**LeetCode:** [#121](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

121. Best Time to Buy and Sell Stock
Dificultad: Easy

Se te da un arreglo `prices` donde prices[i] es el precio de una acción dada en
el i-ésimo día.

Quieres maximizar tu ganancia eligiendo un solo día para comprar una acción y
eligiendo un día diferente en el futuro para venderla.

Devuelve la ganancia máxima que puedes obtener de esta transacción. Si no puedes
obtener ninguna ganancia, devuelve 0.

Ejemplo 1:
  Input: prices = [7,1,5,3,6,4]
  Output: 5
  Explicación: Compra el día 2 (precio = 1) y vende el día 5 (precio = 6),
    ganancia = 6-1 = 5. Nota que comprar el día 2 y vender el día 1 no está
    permitido porque debes comprar antes de vender.

Ejemplo 2:
  Input: prices = [7,6,4,3,1]
  Output: 0
  Explicación: En este caso no se realiza ninguna transacción y la ganancia
    máxima = 0.

Restricciones:
  - 1 <= prices.length <= 10^5
  - 0 <= prices[i] <= 10^4

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Un recorrido guardando el precio mínimo hasta hoy y el mejor beneficio.

## Complejidad

O(n) tiempo, O(1) espacio
