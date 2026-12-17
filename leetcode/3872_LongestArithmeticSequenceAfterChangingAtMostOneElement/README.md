# [3872. Longest Arithmetic Sequence After Changing At Most One Element](https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/)

**Difficulty:** Medium
**Topics:** Array, Dynamic Programming

---

## Problem

You are given an integer array `nums`.

A subarray is **arithmetic** if the difference between consecutive elements in it is constant.

You may replace **at most one** element of `nums` with any integer. Then you select an arithmetic subarray from `nums`.

Return the **maximum length** of the arithmetic subarray you can select.

### Example 1

```
Input: nums = [9,7,5,10,1]
Output: 5
```

**Explanation:**

- Replace `nums[3] = 10` with `3`. The array becomes `[9, 7, 5, 3, 1]`.
- Select `[9, 7, 5, 3, 1]`. It is arithmetic, with common difference `-2`.

### Example 2

```
Input: nums = [1,2,6,7]
Output: 3
```

**Explanation:**

- Replace `nums[0] = 1` with `-2`. The array becomes `[-2, 2, 6, 7]`.
- Select `[-2, 2, 6]`. It is arithmetic, with common difference `4`.

> The original problem text says the selected subarray is `[-2, 2, 6, 7]`, but that isn't arithmetic (`7 - 6 = 1`). The subarray that gives the output of 3 is `[-2, 2, 6]`.

### Constraints

- `4 <= nums.length <= 10⁵`
- `1 <= nums[i] <= 10⁵`

---

## Intuition

The replaced element can be any integer, so there are two ways a replacement helps:

1. **Extend a run by one.** Take any arithmetic run and replace the element just before or just after it so that it continues the pattern. The run gets one longer.
2. **Bridge two runs.** Replace `nums[i]` so that `nums[i-1], nums[i], nums[i+1]` is arithmetic. That needs a common difference
   `d = (nums[i+1] - nums[i-1]) / 2`,
   which only works if `nums[i+1] - nums[i-1]` is **even**, because the replacement has to be an integer. From there, the sequence keeps growing:
   - to the **left**, while the run ending at `i-1` has difference `d`;
   - to the **right**, while the run starting at `i+1` has difference `d`.

## Approach

1. Build `left[i]`: the length of the longest arithmetic subarray **ending** at `i`.
   - `left[0] = 1`, `left[1] = 2`
   - `left[i] = left[i-1] + 1` if `nums[i] - nums[i-1] == nums[i-1] - nums[i-2]`, otherwise `2`.
2. Build `right[i]`: the length of the longest arithmetic subarray **starting** at `i`, the same way from the right.
3. For each index `i`, treat `nums[i]` as the replaced element:
   - **Extend:** `left[i-1] + 1` (if `i > 0`) and `right[i+1] + 1` (if `i < n-1`).
   - **Bridge** (if `0 < i < n-1` and `nums[i+1] - nums[i-1]` is even): with `d = (nums[i+1] - nums[i-1]) / 2`, start from `cur = 3`.
     - If `i >= 2` and `nums[i-1] - nums[i-2] == d`, add `left[i-1] - 1`.
     - If `i + 2 < n` and `nums[i+2] - nums[i+1] == d`, add `right[i+1] - 1`.
4. Return the largest candidate, capped at `n`.

> We add `left[i-1] - 1` because `left[i-1]` already counts `nums[i-1]`, which is part of the 3-element core.

### Dry run — `nums = [9,7,5,10,1]`

| i   | nums | left | right |
| --- | ---- | ---- | ----- |
| 0   | 9    | 1    | 3     |
| 1   | 7    | 2    | 2     |
| 2   | 5    | 3    | 2     |
| 3   | 10   | 2    | 2     |
| 4   | 1    | 2    | 1     |

- At `i = 3`: `nums[4] - nums[2] = 1 - 5 = -4` is even, so `d = -2`.
  - Left: `nums[2] - nums[1] = -2 == d`, so add `left[2] - 1 = 2`, giving `cur = 5`.
  - Right: `i + 2 = 5` is out of range.
- The answer is **5**. ✅

---

## Solution — Python

```python
from typing import List


class Solution:
    def longestArithmetic(self, nums: List[int]) -> int:
        n = len(nums)
        if n <= 3:
            return n

        # left[i]: longest arithmetic run ending at i
        left = [1] * n
        left[1] = 2
        for i in range(2, n):
            if nums[i] - nums[i - 1] == nums[i - 1] - nums[i - 2]:
                left[i] = left[i - 1] + 1
            else:
                left[i] = 2

        # right[i]: longest arithmetic run starting at i
        right = [1] * n
        right[n - 2] = 2
        for i in range(n - 3, -1, -1):
            if nums[i + 1] - nums[i] == nums[i + 2] - nums[i + 1]:
                right[i] = right[i + 1] + 1
            else:
                right[i] = 2

        ans = 2
        for i in range(n):
            # Replace nums[i] to extend the run that ends just before it
            if i > 0:
                ans = max(ans, left[i - 1] + 1)
            # Replace nums[i] to extend the run that starts just after it
            if i < n - 1:
                ans = max(ans, right[i + 1] + 1)
            # Replace nums[i] to bridge the runs on both sides
            if 0 < i < n - 1:
                gap = nums[i + 1] - nums[i - 1]
                if gap % 2 == 0:
                    d = gap // 2
                    cur = 3
                    if i >= 2 and nums[i - 1] - nums[i - 2] == d:
                        cur += left[i - 1] - 1
                    if i + 2 < n and nums[i + 2] - nums[i + 1] == d:
                        cur += right[i + 1] - 1
                    ans = max(ans, cur)

        return min(ans, n)
```

## Solution — TypeScript

```typescript
function longestArithmetic(nums: number[]): number {
  const n = nums.length;
  if (n <= 3) return n;

  // left[i]: longest arithmetic run ending at i
  const left: number[] = new Array(n).fill(1);
  left[1] = 2;
  for (let i = 2; i < n; i++) {
    left[i] =
      nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2] ? left[i - 1] + 1 : 2;
  }

  // right[i]: longest arithmetic run starting at i
  const right: number[] = new Array(n).fill(1);
  right[n - 2] = 2;
  for (let i = n - 3; i >= 0; i--) {
    right[i] =
      nums[i + 1] - nums[i] === nums[i + 2] - nums[i + 1]
        ? right[i + 1] + 1
        : 2;
  }

  let ans = 2;
  for (let i = 0; i < n; i++) {
    // Replace nums[i] to extend the run that ends just before it
    if (i > 0) ans = Math.max(ans, left[i - 1] + 1);
    // Replace nums[i] to extend the run that starts just after it
    if (i < n - 1) ans = Math.max(ans, right[i + 1] + 1);
    // Replace nums[i] to bridge the runs on both sides
    if (i > 0 && i < n - 1) {
      const gap = nums[i + 1] - nums[i - 1];
      if (gap % 2 === 0) {
        const d = gap / 2;
        let cur = 3;
        if (i >= 2 && nums[i - 1] - nums[i - 2] === d) {
          cur += left[i - 1] - 1;
        }
        if (i + 2 < n && nums[i + 2] - nums[i + 1] === d) {
          cur += right[i + 1] - 1;
        }
        ans = Math.max(ans, cur);
      }
    }
  }

  return Math.min(ans, n);
}
```

---

## Complexity

|           |                                           |
| --------- | ----------------------------------------- |
| **Time**  | `O(n)`: three linear passes               |
| **Space** | `O(n)`: for the `left` and `right` arrays |

## Key Takeaways

- This uses the same **prefix/suffix run** pattern as "change at most one element" problems like LeetCode 3738.
- Bridging only works when the gap `nums[i+1] - nums[i-1]` is **even**, because the replacement must be an integer.
- A bridged run can only take in a neighbouring run whose difference matches `d`. Check each side separately before adding its length.
- In TypeScript, `gap % 2 === 0` also works for negative gaps (`-4 % 2` is `-0`, and `-0 === 0` is true).
