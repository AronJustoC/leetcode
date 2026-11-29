import { mergeKLists } from '../../../ejercicios/1.5-heaps/1.5.1-merge-k-sorted-linked-lists/solution';
import { arrayToList, listToArray } from '../../utils/listHelpers';

const run = (arrs: number[][]) => listToArray(mergeKLists(arrs.map(arrayToList)));

describe('23. Merge k Sorted Lists', () => {
  it('Ejemplo 1', () => expect(run([[1, 4, 5], [1, 3, 4], [2, 6]])).toEqual([1, 1, 2, 3, 4, 4, 5, 6]));
  it('Ejemplo 2', () => expect(run([])).toEqual([]));
  it('Ejemplo 3', () => expect(run([[]])).toEqual([]));
  it('una sola lista', () => expect(run([[1, 2, 3]])).toEqual([1, 2, 3]));
  it('mezcla de vacías y negativos', () => expect(run([[], [-5, 0], [], [-10, 10]])).toEqual([-10, -5, 0, 10]));
});
