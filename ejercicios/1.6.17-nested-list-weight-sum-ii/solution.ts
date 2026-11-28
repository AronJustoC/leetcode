/**
 * 364. Nested List Weight Sum II
 * LeetCode: https://leetcode.com/problems/nested-list-weight-sum-ii/
 * Dificultad: Medium
 *
 * Se te da una lista anidada de enteros `nestedList`. Cada elemento es o bien un
 * entero o bien una lista cuyos elementos también pueden ser enteros u otras listas.
 *
 * La profundidad de un entero es el número de listas dentro de las que se encuentra.
 * Sea `maxDepth` la profundidad máxima de cualquier entero.
 *
 * El peso de un entero es maxDepth - (la profundidad del entero) + 1.
 *
 * Devuelve la suma de cada entero en `nestedList` multiplicado por su peso.
 *
 * Ejemplo 1:
 *   Input: nestedList = [[1,1],2,[1,1]]
 *   Output: 8
 *   Explicación: Cuatro 1 con peso 1, un 2 con peso 2.
 *     1*1 + 1*1 + 2*2 + 1*1 + 1*1 = 8
 *
 * Ejemplo 2:
 *   Input: nestedList = [1,[4,[6]]]
 *   Output: 17
 *   Explicación: Un 1 con peso 3, un 4 con peso 2 y un 6 con peso 1.
 *     1*3 + 4*2 + 6*1 = 17
 *
 * Restricciones:
 *   - 1 <= nestedList.length <= 50
 *   - Los valores de los enteros en la lista anidada están en el rango [-100, 100].
 *   - La profundidad máxima de cualquier entero es menor o igual a 50.
 *   - No hay listas vacías.
 */
// NestedInteger: ../1.6.16-nested-list-weight-sum/solution.ts
// export class NestedInteger {
//   private value: number | null;
//   private list: NestedInteger[];
//
//   constructor(value?: number) {
//     this.value = value === undefined ? null : value;
//     this.list = [];
//   }
//
//   /** Devuelve true si este NestedInteger contiene un único entero. */
//   isInteger(): boolean {
//     return this.value !== null;
//   }
//
//   /** Devuelve el entero si contiene un único entero; si no, null. */
//   getInteger(): number | null {
//     return this.value;
//   }
//
//   /** Asigna un único entero a este NestedInteger. */
//   setInteger(value: number): void {
//     this.value = value;
//     this.list = [];
//   }
//
//   /** Agrega un elemento a la lista de este NestedInteger. */
//   add(elem: NestedInteger): void {
//     this.value = null;
//     this.list.push(elem);
//   }
//
//   /** Devuelve la lista anidada si contiene una lista; si no, un arreglo vacío. */
//   getList(): NestedInteger[] {
//     return this.list;
//   }
// }
import { NestedInteger } from '../1.6.16-nested-list-weight-sum/solution';

export function depthSumInverse(nestedList: NestedInteger[]): number {
  // TODO: escribe tu solución aquí
  void [nestedList]; // evita errores de parámetros sin usar
  throw new Error('Not implemented');
}
