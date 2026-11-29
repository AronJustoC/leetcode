import { swapPairs } from '../../../ejercicios/1.2-linkedLists/1.2.11-swap-nodes-in-pairs/solution';
import { arrayToList, getNodeAt, listToArray } from '../../utils/listHelpers';

const run = (a: number[]) => listToArray(swapPairs(arrayToList(a)));

describe('24. Swap Nodes in Pairs', () => {
  it('Ejemplo 1', () => expect(run([1, 2, 3, 4])).toEqual([2, 1, 4, 3]));
  it('Ejemplo 2', () => expect(run([])).toEqual([]));
  it('Ejemplo 3', () => expect(run([1])).toEqual([1]));
  it('Ejemplo 4', () => expect(run([1, 2, 3])).toEqual([2, 1, 3]));
  it('intercambia nodos, no valores', () => {
    const head = arrayToList([1, 2]);
    const second = getNodeAt(head, 1);
    expect(swapPairs(head)).toBe(second);
  });
});
