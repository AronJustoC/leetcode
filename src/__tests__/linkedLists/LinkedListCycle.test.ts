import { hasCycle } from '../../../ejercicios/1.2-linkedLists/1.2.1-linked-list-cycle/solution';
import { createCycleList } from '../../utils/listHelpers';

describe('141. Linked List Cycle', () => {
  it('Ejemplo 1', () => expect(hasCycle(createCycleList([3, 2, 0, -4], 1))).toBe(true));
  it('Ejemplo 2', () => expect(hasCycle(createCycleList([1, 2], 0))).toBe(true));
  it('Ejemplo 3', () => expect(hasCycle(createCycleList([1], -1))).toBe(false));
  it('lista vacía', () => expect(hasCycle(null)).toBe(false));
  it('un nodo apuntándose a sí mismo', () => expect(hasCycle(createCycleList([1], 0))).toBe(true));
  it('lista larga sin ciclo', () => expect(hasCycle(createCycleList([1, 2, 3, 4, 5, 6], -1))).toBe(false));
});
