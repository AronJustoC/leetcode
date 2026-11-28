# 1.9.18. Integer Break

**Sección:** Maths  
**Código:** [solution.ts](solution.ts)

## Enunciado

343. Integer Break

Dificultad: Medium

Dado un entero `n`, descomponlo en la suma de `k` enteros positivos, donde
k >= 2, y maximiza el producto de esos enteros.

Devuelve el producto máximo que puedes obtener.

Ejemplo 1:
  Input: n = 2
  Output: 1
  Explicación: 2 = 1 + 1, 1 × 1 = 1.

Ejemplo 2:
  Input: n = 10
  Output: 36
  Explicación: 10 = 3 + 3 + 4, 3 × 3 × 4 = 36.

Restricciones:
  2 <= n <= 58

## Enfoque

Greedy: usar partes de 3 y, si sobra, una de 2; o programación dinámica.

## Complejidad

O(1) o O(n) tiempo, O(1) espacio
