import { rightSideView } from '../../../ejercicios/1.3-trees/1.3.29-binary-tree-right-side-view/solution';
import { arrayToTree } from '../../utils/treeHelpers';

describe('199. Binary Tree Right Side View', () => {
  it('ejemplo 1', () => {
    expect(rightSideView(arrayToTree([1, 2, 3, null, 5, null, 4]))).toEqual([1, 3, 4]);
  });
  it('ejemplo 2', () => {
    expect(rightSideView(arrayToTree([1, 2, 3, 4, null, null, null, 5]))).toEqual([1, 3, 4, 5]);
  });
  it('ejemplo 3', () => {
    expect(rightSideView(arrayToTree([1, null, 3]))).toEqual([1, 3]);
  });
  it('ejemplo 4: vacío', () => {
    expect(rightSideView(arrayToTree([]))).toEqual([]);
  });
  it('solo hijos izquierdos', () => {
    expect(rightSideView(arrayToTree([1, 2, null, 3]))).toEqual([1, 2, 3]);
  });
});
