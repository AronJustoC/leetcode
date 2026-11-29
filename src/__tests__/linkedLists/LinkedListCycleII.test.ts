import { detectCycle } from '../../../ejercicios/1.2-linkedLists/1.2.6-linked-list-cycle-ii/solution';
import { createCycleList, getNodeAt } from '../../utils/listHelpers';

function check(arr: number[], pos: number) {
  const head = createCycleList(arr, pos);
  const expected = pos < 0 ? null : getNodeAt(head, pos);
  expect(detectCycle(head)).toBe(expected);
}

describe('142. Linked List Cycle II', () => {
  it('Ejemplo 1', () => check([3, 2, 0, -4], 1));
  it('Ejemplo 2', () => check([1, 2], 0));
  it('Ejemplo 3', () => check([1], -1));
  it('lista vacía', () => expect(detectCycle(null)).toBeNull());
  it('auto-ciclo en un nodo', () => check([5], 0));
  it('ciclo en el último nodo', () => check([1, 2, 3, 4, 5], 4));
});
