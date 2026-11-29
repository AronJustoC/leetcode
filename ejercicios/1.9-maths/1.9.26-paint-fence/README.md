# 1.9.26. Paint Fence

**Sección:** Maths  
**LeetCode:** [#276](https://leetcode.com/problems/paint-fence/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

276. Paint Fence

Dificultad: Medium

Estás pintando una cerca de `n` postes con `k` colores diferentes. Debes
pintar los postes siguiendo estas reglas:
  - Cada poste debe pintarse exactamente de un color.
  - No puede haber tres o más postes consecutivos del mismo color.

Dados los dos enteros `n` y `k`, devuelve el número de formas en que puedes pintar la cerca.

Ejemplo 1:
  Input: n = 3, k = 2
  Output: 6
  Explicación: Se muestran todas las posibilidades. Pintar los tres postes
  del mismo color (rojo-rojo-rojo o verde-verde-verde) es inválido porque no
  puede haber tres postes consecutivos del mismo color.

Ejemplo 2:
  Input: n = 1, k = 1
  Output: 1

Ejemplo 3:
  Input: n = 7, k = 2
  Output: 42

Restricciones:
  1 <= n <= 50
  1 <= k <= 10^5
  Los casos de prueba garantizan que la respuesta está en el rango [0, 2^31 - 1] para los n y k dados.

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Programación dinámica con dos estados por poste: mismo color o distinto color que el anterior.

## Complejidad

O(n) tiempo, O(1) espacio
