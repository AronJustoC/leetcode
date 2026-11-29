import { twoSum, twoSumBruteForce } from '../../ejercicios/1.6-arrays/1.6.8-two-sum/solution';

describe('TwoSum', () => {
  describe('twoSum (HashMap approach)', () => {
    it('should find two numbers that sum to target', () => {
      expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
    });

    it('should handle negative numbers', () => {
      expect(twoSum([-3, 4, 3, 90], 0)).toEqual([0, 2]);
    });

    it('should return empty array if no solution exists', () => {
      expect(twoSum([1, 2, 3], 10)).toEqual([]);
    });

    it('should handle large numbers', () => {
      expect(twoSum([1000000, 2000000, 3000000], 5000000)).toEqual([1, 2]);
    });
  });

  describe('twoSumBruteForce', () => {
    it('should find two numbers that sum to target', () => {
      expect(twoSumBruteForce([2, 7, 11, 15], 9)).toEqual([0, 1]);
    });
  });
});
