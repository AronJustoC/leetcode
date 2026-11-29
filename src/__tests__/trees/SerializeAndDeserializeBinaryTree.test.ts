import { Codec } from '../../../ejercicios/1.3-trees/1.3.38-serialize-and-deserialize-binary-tree/solution';
import { arrayToTree, treeToArray } from '../../utils/treeHelpers';

const roundTrip = (arr: Array<number | null>): Array<number | null> => {
  const ser = new Codec();
  const deser = new Codec();
  return treeToArray(deser.deserialize(ser.serialize(arrayToTree(arr))));
};

describe('297. Serialize and Deserialize Binary Tree', () => {
  it('ejemplo 1', () => {
    expect(roundTrip([1, 2, 3, null, null, 4, 5])).toEqual([1, 2, 3, null, null, 4, 5]);
  });
  it('ejemplo 2: vacío', () => {
    expect(roundTrip([])).toEqual([]);
  });
  it('valores negativos y de varios dígitos', () => {
    expect(roundTrip([-1000, 999, -5])).toEqual([-1000, 999, -5]);
  });
  it('árbol degenerado', () => {
    expect(roundTrip([1, null, 2, null, 3, null, 4])).toEqual([1, null, 2, null, 3, null, 4]);
  });
  it('serialize devuelve string', () => {
    expect(typeof new Codec().serialize(arrayToTree([1]))).toBe('string');
  });
});
