# 2256. Minimum Average Difference

**Difficulty:** Medium
**Link:** [LeetCode 2256](https://leetcode.com/problems/minimum-average-difference/)
**Topics:** Array, Prefix Sum

## Problem

You are given a **0-indexed** integer array `nums` of length `n`.

The **average difference** of index `i` is the absolute difference between:

- the average of the **first `i + 1`** elements of `nums`, and
- the average of the **last `n - i - 1`** elements.

Both averages are rounded **down** to the nearest integer.

Return the index with the **minimum** average difference. If several indices tie, return the **smallest** one.

**Notes**

- The absolute difference of two numbers is the absolute value of their difference.
- The average of `n` elements is their sum divided by `n` using integer division.
- The average of `0` elements is `0`.

### Example 1

```
Input:  nums = [2,5,3,9,5,3]
Output: 3
```

| Index | Left avg       | Right avg     | Difference |
| ----- | -------------- | ------------- | ---------- |
| 0     | 2 / 1 = 2      | 25 / 5 = 5    | 3          |
| 1     | 7 / 2 = 3      | 20 / 4 = 5    | 2          |
| 2     | 10 / 3 = 3     | 17 / 3 = 5    | 2          |
| **3** | **19 / 4 = 4** | **8 / 2 = 4** | **0**      |
| 4     | 24 / 5 = 4     | 3 / 1 = 3     | 1          |
| 5     | 27 / 6 = 4     | 0             | 4          |

Index 3 has the smallest difference, so the answer is `3`.

### Example 2

```
Input:  nums = [0]
Output: 0
```

There is only one index: `|0 / 1 - 0| = 0`.

### Constraints

- `1 <= nums.length <= 10^5`
- `0 <= nums[i] <= 10^5`

## Approach: Running Prefix Sum

Computing both averages from scratch at every index costs O(n²), which is too slow for `n = 10^5`. But each average depends only on a **sum** and a **count**:

- Left sum = sum of `nums[0..i]`, which we can grow by one element per step.
- Right sum = `total - leftSum`.

So we:

1. Add up the whole array once to get `total`.
2. Walk through the array, keeping a running `prefix` sum.
3. At each index `i`:
   - `leftAvg  = floor(prefix / (i + 1))`
   - `rightAvg = floor((total - prefix) / (n - i - 1))`, or `0` when no elements are on the right (the last index). This also avoids dividing by zero.
   - Compare `|leftAvg - rightAvg|` against the best so far.
4. Update the answer only on a **strictly smaller** difference, so ties keep the smallest index.

### Why overflow isn't a concern

The largest possible sum is `10^5 × 10^5 = 10^10`. That is far below `Number.MAX_SAFE_INTEGER` (≈ 9 × 10^15), so plain JavaScript numbers keep it exact.

## Solution (TypeScript)

```typescript
function minimumAverageDifference(nums: number[]): number {
  const n = nums.length;
  let total = 0;
  for (const x of nums) total += x;

  let prefix = 0;
  let minDiff = Infinity;
  let ans = 0;

  for (let i = 0; i < n; i++) {
    prefix += nums[i];
    const leftAvg = Math.floor(prefix / (i + 1));
    const rightCount = n - i - 1;
    const rightAvg =
      rightCount === 0 ? 0 : Math.floor((total - prefix) / rightCount);
    const diff = Math.abs(leftAvg - rightAvg);

    if (diff < minDiff) {
      minDiff = diff;
      ans = i;
    }
  }

  return ans;
}
```

## Complexity

| Metric | Value | Reason                                                  |
| ------ | ----- | ------------------------------------------------------- |
| Time   | O(n)  | One pass to get the total, one pass to check each index |
| Space  | O(1)  | Only a few scalar variables                             |

## Edge Cases

- **Single element** (`[x]`): the right side is empty, so its average is `0`. The answer is `0`.
- **Last index**: always has an empty right side, which the code handles without dividing by zero.
- **All zeros**: every difference is `0`, so the tie rule returns index `0`.
- **Ties**: strict `<` keeps the earliest index.
