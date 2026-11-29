import { TwoSum } from '../../../ejercicios/1.6-arrays/1.6.2-2-sum-iii-data-structure-design/solution';

describe('170. Two Sum III - Data structure design', () => {
  it('ejemplo 1', () => {
    const ts = new TwoSum();
    ts.add(1);
    ts.add(3);
    ts.add(5);
    expect(ts.find(4)).toBe(true);
    expect(ts.find(7)).toBe(false);
  });

  it('estructura vacía', () => {
    const ts = new TwoSum();
    expect(ts.find(0)).toBe(false);
  });

  it('no usa el mismo elemento dos veces', () => {
    const ts = new TwoSum();
    ts.add(3);
    expect(ts.find(6)).toBe(false);
    ts.add(3);
    expect(ts.find(6)).toBe(true);
  });

  it('números negativos', () => {
    const ts = new TwoSum();
    ts.add(-2);
    ts.add(5);
    expect(ts.find(3)).toBe(true);
    expect(ts.find(-4)).toBe(false);
  });
});
