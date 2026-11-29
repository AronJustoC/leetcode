/**
 * 88. Merge Sorted Array
 * LeetCode: https://leetcode.com/problems/merge-sorted-array/
 * Dificultad: Easy
 *
 * Se te dan dos arreglos de enteros `nums1` y `nums2`, ordenados en orden no
 * decreciente, y dos enteros `m` y `n`, que representan el número de elementos en
 * `nums1` y `nums2` respectivamente.
 *
 * Combina `nums1` y `nums2` en un único arreglo ordenado en orden no decreciente.
 *
 * El arreglo final no debe ser devuelto por la función, sino almacenado dentro del
 * arreglo `nums1`. Para acomodar esto, `nums1` tiene una longitud de m + n, donde
 * los primeros `m` elementos denotan los elementos que deben combinarse, y los
 * últimos `n` elementos están en 0 y deben ignorarse. `nums2` tiene longitud `n`.
 *
 * Ejemplo 1:
 *   Input: nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3
 *   Output: [1,2,2,3,5,6]
 *   Explicación: Los arreglos que estamos combinando son [1,2,3] y [2,5,6].
 *     El resultado de la combinación es [1,2,2,3,5,6].
 *
 * Ejemplo 2:
 *   Input: nums1 = [1], m = 1, nums2 = [], n = 0
 *   Output: [1]
 *   Explicación: Los arreglos que estamos combinando son [1] y [].
 *
 * Ejemplo 3:
 *   Input: nums1 = [0], m = 0, nums2 = [1], n = 1
 *   Output: [1]
 *   Explicación: Los arreglos que estamos combinando son [] y [1]. Nota que como
 *     m = 0, no hay elementos en nums1. El 0 solo está ahí para asegurar que el
 *     resultado de la combinación quepa en nums1.
 *
 * Restricciones:
 *   - nums1.length == m + n
 *   - nums2.length == n
 *   - 0 <= m, n <= 200
 *   - 1 <= m + n <= 200
 *   - -10^9 <= nums1[i], nums2[j] <= 10^9
 *
 * Follow-up: ¿Puedes idear un algoritmo que se ejecute en tiempo O(m + n)?
 */
export function merge(nums1: number[], m: number, nums2: number[], n: number): void {
  // TODO: escribe tu solución aquí
  void [nums1, m, nums2, n]; // evita errores de parámetros sin usar
  throw new Error('Not implemented');
}
