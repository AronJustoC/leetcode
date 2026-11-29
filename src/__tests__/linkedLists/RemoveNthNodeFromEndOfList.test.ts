import { removeNthFromEnd } from '../../../ejercicios/1.2-linkedLists/1.2.12-remove-nth-node-from-end-of-list/solution';
import { arrayToList, listToArray } from '../../utils/listHelpers';

const run = (a: number[], n: number) => listToArray(removeNthFromEnd(arrayToList(a), n));

describe('19. Remove Nth Node From End of List', () => {
  it('Ejemplo 1', () => expect(run([1, 2, 3, 4, 5], 2)).toEqual([1, 2, 3, 5]));
  it('Ejemplo 2', () => expect(run([1], 1)).toEqual([]));
  it('Ejemplo 3', () => expect(run([1, 2], 1)).toEqual([1]));
  it('elimina la cabeza', () => expect(run([1, 2, 3], 3)).toEqual([2, 3]));
  it('elimina la cola', () => expect(run([1, 2, 3], 1)).toEqual([1, 2]));
});
