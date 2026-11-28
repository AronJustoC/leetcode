/**
 * 313. Super Ugly Number
 * LeetCode: https://leetcode.com/problems/super-ugly-number/
 *
 * Dificultad: Medium
 *
 * Un súper número feo (super ugly number) es un entero positivo cuyos factores
 * primos están todos en el arreglo `primes`.
 *
 * Dado un entero `n` y un arreglo de enteros `primes`, devuelve el n-ésimo
 * súper número feo.
 *
 * Se garantiza que el n-ésimo súper número feo cabe en un entero con signo de 32 bits.
 *
 * Ejemplo 1:
 *   Input: n = 12, primes = [2,7,13,19]
 *   Output: 32
 *   Explicación: [1,2,4,7,8,13,14,16,19,26,28,32] es la secuencia de los 12
 *   primeros súper números feos dado primes = [2,7,13,19].
 *
 * Ejemplo 2:
 *   Input: n = 1, primes = [2,3,5]
 *   Output: 1
 *   Explicación: 1 no tiene factores primos, por lo tanto todos sus factores
 *   primos están en el arreglo primes = [2,3,5].
 *
 * Restricciones:
 *   1 <= n <= 10^5
 *   1 <= primes.length <= 100
 *   2 <= primes[i] <= 1000
 *   Se garantiza que primes[i] es un número primo.
 *   Todos los valores de primes son únicos y están ordenados de forma ascendente.
 */
export function nthSuperUglyNumber(n: number, primes: number[]): number {
  // TODO: escribe tu solución aquí
  void [n, primes];
  throw new Error('Not implemented');
}
