import { getIntersectionNode } from '../../../ejercicios/1.2-linkedLists/1.2.5-intersection-of-two-linked-lists/solution';
import { arrayToList, createIntersectingLists } from '../../utils/listHelpers';

function check(listA: number[], listB: number[], skipA: number, skipB: number) {
  const { headA, headB, intersection } = createIntersectingLists(listA, listB, skipA, skipB);
  expect(getIntersectionNode(headA, headB)).toBe(intersection);
}

describe('160. Intersection of Two Linked Lists', () => {
  it('Ejemplo 1', () => check([4, 1, 8, 4, 5], [5, 6, 1, 8, 4, 5], 2, 3));
  it('Ejemplo 2', () => check([1, 9, 1, 2, 4], [3, 2, 4], 3, 1));
  it('Ejemplo 3 (sin intersección)', () => {
    expect(getIntersectionNode(arrayToList([2, 6, 4]), arrayToList([1, 5]))).toBeNull();
  });
  it('misma lista desde la cabeza', () => check([1, 2, 3], [1, 2, 3], 0, 0));
  it('intersección en el último nodo', () => check([1, 2, 3], [9, 3], 2, 1));
  it('un nodo compartido sin prefijos', () => check([7], [7], 0, 0));
});
