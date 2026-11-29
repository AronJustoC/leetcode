import { deleteNode } from '../../../ejercicios/1.2-linkedLists/1.2.3-delete-node-in-a-linked-list/solution';
import { arrayToList, getNodeAt, listToArray } from '../../utils/listHelpers';

function run(arr: number[], index: number): number[] {
  const head = arrayToList(arr);
  deleteNode(getNodeAt(head, index));
  return listToArray(head);
}

describe('237. Delete Node in a Linked List', () => {
  it('Ejemplo 1', () => expect(run([4, 5, 1, 9], 1)).toEqual([4, 1, 9]));
  it('Ejemplo 2', () => expect(run([4, 5, 1, 9], 2)).toEqual([4, 5, 9]));
  it('lista de dos nodos, borra el primero', () => expect(run([1, 2], 0)).toEqual([2]));
  it('borra el penúltimo', () => expect(run([1, 2, 3, 4], 2)).toEqual([1, 2, 4]));
  it('valores negativos', () => expect(run([-3, -2, -1], 0)).toEqual([-2, -1]));
});
