import { singleNumber } from '../../../ejercicios/1.8-bitManipulation/1.8.4-single-number-iii/solution';

// El orden no importa: se normaliza ordenando.
const sorted = (arr: number[]): number[] => [...arr].sort((a, b) => a - b);

describe('260. Single Number III', () => {
  it('Ejemplo 1', () => {
    expect(sorted(singleNumber([1, 2, 1, 3, 2, 5]))).toEqual([3, 5]);
  });
  it('Ejemplo 2', () => {
    expect(sorted(singleNumber([-1, 0]))).toEqual([-1, 0]);
  });
  it('Ejemplo 3', () => {
    expect(sorted(singleNumber([0, 1]))).toEqual([0, 1]);
  });
  it('con negativos y duplicados', () => {
    expect(sorted(singleNumber([-5, 7, -5, 9, 7, -3]))).toEqual([-3, 9]);
  });
  it('valores extremos de 32 bits', () => {
    expect(sorted(singleNumber([-2147483648, 2147483647, 1, 1]))).toEqual([-2147483648, 2147483647]);
  });
});
