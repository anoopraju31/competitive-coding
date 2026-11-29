# 3736. Minimum Moves to Equal Array Elements III

**Difficulty:** Easy

[View on LeetCode](https://leetcode.com/problems/minimum-moves-to-equal-array-elements-iii/)

## Problem

Given an integer array `nums`, one move increases any single element by 1. Return the minimum total number of moves needed to make all elements equal.

## Examples

| Input            | Output | Explanation             |
| ---------------- | ------ | ----------------------- |
| `nums = [2,1,3]` | `3`    | Raise to 3: `1 + 2 + 0` |
| `nums = [4,4,5]` | `2`    | Raise to 5: `1 + 1 + 0` |

## Constraints

- `1 <= nums.length <= 100`
- `1 <= nums[i] <= 100`

## Approach

Values can only increase, so the target cannot be lower than the current maximum. Any higher target costs `n` extra moves per step, so the maximum is optimal. The answer is the sum of each element's gap to it, equivalent to `max * n - sum(nums)`.

## Solution (TypeScript)

```typescript
function minMoves(nums: number[]): number {
  const max = Math.max(...nums);
  return nums.reduce((moves, num) => moves + (max - num), 0);
}
```

## Complexity

- **Time:** O(n)
- **Auxiliary space:** O(1) (the spread in `Math.max(...nums)` passes at most 100 arguments, which is safe here)
