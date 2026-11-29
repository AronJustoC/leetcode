/**
 * 339. Nested List Weight Sum
 * LeetCode: https://leetcode.com/problems/nested-list-weight-sum/
 * Dificultad: Medium
 *
 * Se te da una lista anidada de enteros `nestedList`. Cada elemento es o bien un
 * entero o bien una lista cuyos elementos también pueden ser enteros u otras listas.
 *
 * La profundidad de un entero es el número de listas dentro de las que se encuentra.
 * Por ejemplo, la lista anidada [1,[2,2],[[3],2],1] tiene el valor de cada entero
 * igual a su profundidad.
 *
 * Devuelve la suma de cada entero en `nestedList` multiplicado por su profundidad.
 *
 * Ejemplo 1:
 *   Input: nestedList = [[1,1],2,[1,1]]
 *   Output: 10
 *   Explicación: Cuatro 1 a profundidad 2, un 2 a profundidad 1.
 *     1*2 + 1*2 + 2*1 + 1*2 + 1*2 = 10.
 *
 * Ejemplo 2:
 *   Input: nestedList = [1,[4,[6]]]
 *   Output: 27
 *   Explicación: Un 1 a profundidad 1, un 4 a profundidad 2 y un 6 a profundidad 3.
 *     1*1 + 4*2 + 6*3 = 27.
 *
 * Ejemplo 3:
 *   Input: nestedList = [0]
 *   Output: 0
 *
 * Restricciones:
 *   - 1 <= nestedList.length <= 50
 *   - Los valores de los enteros en la lista anidada están en el rango [-100, 100].
 *   - La profundidad máxima de cualquier entero es menor o igual a 50.
 */

/**
 * Interfaz NestedInteger (proporcionada por LeetCode; ya implementada).
 */
export class NestedInteger {
  private value: number | null;
  private list: NestedInteger[];

  constructor(value?: number) {
    this.value = value === undefined ? null : value;
    this.list = [];
  }

  /** Devuelve true si este NestedInteger contiene un único entero. */
  isInteger(): boolean {
    return this.value !== null;
  }

  /** Devuelve el entero si contiene un único entero; si no, null. */
  getInteger(): number | null {
    return this.value;
  }

  /** Asigna un único entero a este NestedInteger. */
  setInteger(value: number): void {
    this.value = value;
    this.list = [];
  }

  /** Agrega un elemento a la lista de este NestedInteger. */
  add(elem: NestedInteger): void {
    this.value = null;
    this.list.push(elem);
  }

  /** Devuelve la lista anidada si contiene una lista; si no, un arreglo vacío. */
  getList(): NestedInteger[] {
    return this.list;
  }
}

/** Utilidad para construir un NestedInteger[] a partir de un arreglo anidado JS. */
export type Nested = number | Nested[];
export function buildNestedList(arr: Nested[]): NestedInteger[] {
  return arr.map((x) => {
    if (typeof x === 'number') return new NestedInteger(x);
    const ni = new NestedInteger();
    buildNestedList(x).forEach((c) => ni.add(c));
    return ni;
  });
}

export function depthSum(nestedList: NestedInteger[]): number {
  // TODO: escribe tu solución aquí
  void [nestedList]; // evita errores de parámetros sin usar
  throw new Error('Not implemented');
}
