import { BSTIterator } from '../../../ejercicios/1.3-trees/1.3.2-bst-iterator/solution';
import { arrayToTree } from '../../utils/treeHelpers';

describe('173. Binary Search Tree Iterator', () => {
  it('ejemplo 1', () => {
    const it2 = new BSTIterator(arrayToTree([7, 3, 15, null, null, 9, 20]));
    expect(it2.next()).toBe(3);
    expect(it2.next()).toBe(7);
    expect(it2.hasNext()).toBe(true);
    expect(it2.next()).toBe(9);
    expect(it2.hasNext()).toBe(true);
    expect(it2.next()).toBe(15);
    expect(it2.hasNext()).toBe(true);
    expect(it2.next()).toBe(20);
    expect(it2.hasNext()).toBe(false);
  });
  it('un solo nodo', () => {
    const it2 = new BSTIterator(arrayToTree([1]));
    expect(it2.hasNext()).toBe(true);
    expect(it2.next()).toBe(1);
    expect(it2.hasNext()).toBe(false);
  });
  it('árbol degenerado a la derecha', () => {
    const it2 = new BSTIterator(arrayToTree([1, null, 2, null, 3]));
    const out: number[] = [];
    while (it2.hasNext()) out.push(it2.next());
    expect(out).toEqual([1, 2, 3]);
  });
  it('árbol degenerado a la izquierda', () => {
    const it2 = new BSTIterator(arrayToTree([3, 2, null, 1]));
    const out: number[] = [];
    while (it2.hasNext()) out.push(it2.next());
    expect(out).toEqual([1, 2, 3]);
  });
});
