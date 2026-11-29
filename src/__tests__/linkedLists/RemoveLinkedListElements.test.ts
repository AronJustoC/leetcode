import { removeElements } from '../../../ejercicios/1.2-linkedLists/1.2.8-remove-linked-list-elements/solution';
import { arrayToList, listToArray } from '../../utils/listHelpers';

const run = (a: number[], v: number) => listToArray(removeElements(arrayToList(a), v));

describe('203. Remove Linked List Elements', () => {
  it('Ejemplo 1', () => expect(run([1, 2, 6, 3, 4, 5, 6], 6)).toEqual([1, 2, 3, 4, 5]));
  it('Ejemplo 2', () => expect(run([], 1)).toEqual([]));
  it('Ejemplo 3', () => expect(run([7, 7, 7, 7], 7)).toEqual([]));
  it('valor no presente', () => expect(run([1, 2, 3], 9)).toEqual([1, 2, 3]));
  it('elimina en la cabeza', () => expect(run([2, 2, 1, 2], 2)).toEqual([1]));
});
