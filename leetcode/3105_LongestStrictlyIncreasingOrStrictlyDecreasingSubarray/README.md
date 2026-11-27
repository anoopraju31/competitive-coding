# 3105. Longest Strictly Increasing or Strictly Decreasing Subarray

**Difficulty:** Easy

[View on LeetCode](https://leetcode.com/problems/longest-strictly-increasing-or-strictly-decreasing-subarray/)

## Problem

Given an integer array `nums`, return the length of the longest subarray that is either strictly increasing or strictly decreasing.

## Examples

| Input                | Output | A longest subarray |
| -------------------- | ------ | ------------------ |
| `nums = [1,4,3,3,2]` | `2`    | `[1,4]`            |
| `nums = [3,3,3,3]`   | `1`    | `[3]`              |
| `nums = [3,2,1]`     | `3`    | `[3,2,1]`          |

## Constraints

- `1 <= nums.length <= 50`
- `1 <= nums[i] <= 50`

## Approach

Traverse the array once, keeping two run lengths:

- `inc`: length of the strictly increasing run ending at the current element.
- `dec`: length of the strictly decreasing run ending at the current element.

Extend a run when its pattern holds, otherwise reset it to 1. Equal neighbors reset both. Track the largest value seen.

## Solution (TypeScript)

```typescript
function longestMonotonicSubarray(nums: number[]): number {
  let inc = 1;
  let dec = 1;
  let best = 1;

  for (let i = 1; i < nums.length; i++) {
    inc = nums[i] > nums[i - 1] ? inc + 1 : 1;
    dec = nums[i] < nums[i - 1] ? dec + 1 : 1;
    best = Math.max(best, inc, dec);
  }

  return best;
}
```

## Edge Case

For a single-element array such as `[1]`, the loop does not run and the result is `1`.

## Complexity

- **Time:** O(n)
- **Space:** O(1)
