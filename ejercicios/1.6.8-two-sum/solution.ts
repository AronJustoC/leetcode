/**
 * Problem: Two Sum (LeetCode #1)
 * LeetCode: https://leetcode.com/problems/two-sum/
 *
 * Given an array of integers nums and an integer target,
 * return the indices of the two numbers that add up to target.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function twoSum(nums: number[], target: number): number[] {
  const map = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (map.has(complement)) {
      return [map.get(complement)!, i];
    }

    map.set(nums[i], i);
  }

  return [];
}

/**
 * Brute force approach (not recommended)
 * Time Complexity: O(n²)
 * Space Complexity: O(1)
 */
export function twoSumBruteForce(nums: number[], target: number): number[] {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
  return [];
}
