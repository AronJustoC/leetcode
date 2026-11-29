import { deleteDuplicates } from '../../../ejercicios/1.2-linkedLists/1.2.9-remove-duplicates-from-sorted-linked-list/solution';
import { arrayToList, listToArray } from '../../utils/listHelpers';

const run = (a: number[]) => listToArray(deleteDuplicates(arrayToList(a)));

describe('83. Remove Duplicates from Sorted List', () => {
  it('Ejemplo 1', () => expect(run([1, 1, 2])).toEqual([1, 2]));
  it('Ejemplo 2', () => expect(run([1, 1, 2, 3, 3])).toEqual([1, 2, 3]));
  it('lista vacía', () => expect(run([])).toEqual([]));
  it('todos iguales', () => expect(run([4, 4, 4])).toEqual([4]));
  it('sin duplicados con negativos', () => expect(run([-2, -1, 0])).toEqual([-2, -1, 0]));
});
