import { mergeTwoLists } from '../../../ejercicios/1.2-linkedLists/1.2.4-merge-two-sorted-lists/solution';
import { arrayToList, listToArray } from '../../utils/listHelpers';

const run = (a: number[], b: number[]) => listToArray(mergeTwoLists(arrayToList(a), arrayToList(b)));

describe('21. Merge Two Sorted Lists', () => {
  it('Ejemplo 1', () => expect(run([1, 2, 4], [1, 3, 4])).toEqual([1, 1, 2, 3, 4, 4]));
  it('Ejemplo 2', () => expect(run([], [])).toEqual([]));
  it('Ejemplo 3', () => expect(run([], [0])).toEqual([0]));
  it('segunda lista vacía', () => expect(run([1, 2], [])).toEqual([1, 2]));
  it('sin solapamiento', () => expect(run([5, 6, 7], [1, 2])).toEqual([1, 2, 5, 6, 7]));
  it('negativos y duplicados', () => expect(run([-3, 0, 0], [-3, 1])).toEqual([-3, -3, 0, 0, 1]));
});
