import { summaryRanges } from '../../../ejercicios/1.6-arrays/1.6.31-summary-ranges/solution';

describe('228. Summary Ranges', () => {
  it('ejemplo 1', () => expect(summaryRanges([0, 1, 2, 4, 5, 7])).toEqual(['0->2', '4->5', '7']));
  it('ejemplo 2', () => expect(summaryRanges([0, 2, 3, 4, 6, 8, 9])).toEqual(['0', '2->4', '6', '8->9']));
  it('arreglo vacío', () => expect(summaryRanges([])).toEqual([]));
  it('un elemento negativo', () => expect(summaryRanges([-1])).toEqual(['-1']));
  it('extremos de 32 bits', () =>
    expect(summaryRanges([-2147483648, 2147483647])).toEqual(['-2147483648', '2147483647']));
});
