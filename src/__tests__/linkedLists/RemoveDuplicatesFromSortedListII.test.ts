import { deleteDuplicates } from '../../../ejercicios/1.2-linkedLists/1.2.10-remove-duplicates-from-sorted-linked-list-ii/solution';
import { arrayToList, listToArray } from '../../utils/listHelpers';

const run = (a: number[]) => listToArray(deleteDuplicates(arrayToList(a)));

describe('82. Remove Duplicates from Sorted List II', () => {
  it('Ejemplo 1', () => expect(run([1, 2, 3, 3, 4, 4, 5])).toEqual([1, 2, 5]));
  it('Ejemplo 2', () => expect(run([1, 1, 1, 2, 3])).toEqual([2, 3]));
  it('lista vacía', () => expect(run([])).toEqual([]));
  it('todos duplicados', () => expect(run([1, 1, 2, 2])).toEqual([]));
  it('duplicados al final', () => expect(run([1, 2, 3, 3])).toEqual([1, 2]));
});
