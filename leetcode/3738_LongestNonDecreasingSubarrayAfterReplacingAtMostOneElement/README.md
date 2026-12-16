# [3738. Longest Non-Decreasing Subarray After Replacing at Most One Element](https://leetcode.com/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/)

**Difficulty:** Medium
**Topics:** Array, Dynamic Programming

---

## Problem

You are given an integer array `nums`.

You may replace **at most one** element in the array with any integer value of your choice.

Return the length of the **longest non-decreasing subarray** you can get after at most one replacement.

An array is **non-decreasing** if each element is greater than or equal to the one before it (if there is one).

### Example 1

```
Input: nums = [1,2,3,1,2]
Output: 4
```

**Explanation:** Replacing `nums[3] = 1` with `3` gives `[1, 2, 3, 3, 2]`.
The longest non-decreasing subarray is `[1, 2, 3, 3]`, which has length 4.

### Example 2

```
Input: nums = [2,2,2,2,2]
Output: 5
```

**Explanation:** All elements are equal, so the array is already non-decreasing and the whole array is a subarray of length 5.

### Constraints

- `1 <= nums.length <= 10⁵`
- `-10⁹ <= nums[i] <= 10⁹`

---

## Intuition

The replaced element can take **any** value, so we can always make it fit with its neighbours. That leaves three cases:

1. **Extend a run by one.** Take any non-decreasing run and replace the element just before or just after it. Setting that element equal to the run's boundary value makes the run one longer.
2. **Bridge two runs.** Say a run ends at `i - 1` and another starts at `i + 1`. If `nums[i - 1] <= nums[i + 1]`, we can set `nums[i]` to any value between them (for example `nums[i - 1]`), which joins the two runs:
   `left[i - 1] + 1 + right[i + 1]`.
3. **No replacement needed.** This case is already covered, since every result is capped at `n`.

## Approach

1. Build `left[i]`: the length of the longest non-decreasing subarray **ending** at `i`.
2. Build `right[i]`: the length of the longest non-decreasing subarray **starting** at `i`.
3. For each index `i`, treat `nums[i]` as the replaced element:
   - If `i > 0`: candidate `left[i - 1] + 1`.
   - If `i < n - 1`: candidate `right[i + 1] + 1`.
   - If `0 < i < n - 1` and `nums[i - 1] <= nums[i + 1]`: candidate `left[i - 1] + 1 + right[i + 1]`.
4. The answer is the largest candidate, capped at `n` (and at least 1).

### Dry run — `nums = [1,2,3,1,2]`

| i   | nums | left | right |
| --- | ---- | ---- | ----- |
| 0   | 1    | 1    | 3     |
| 1   | 2    | 2    | 2     |
| 2   | 3    | 3    | 1     |
| 3   | 1    | 1    | 2     |
| 4   | 2    | 2    | 1     |

- At `i = 3`: `nums[2] = 3 > nums[4] = 2`, so the runs can't be bridged. `left[2] + 1 = 4` is still a candidate.
- No other candidate is larger, so the answer is **4**. ✅

---

## Solution — Python

```python
from typing import List


class Solution:
    def longestSubarray(self, nums: List[int]) -> int:
        n = len(nums)
        if n <= 2:
            return n

        # left[i]: longest non-decreasing run ending at i
        left = [1] * n
        for i in range(1, n):
            if nums[i] >= nums[i - 1]:
                left[i] = left[i - 1] + 1

        # right[i]: longest non-decreasing run starting at i
        right = [1] * n
        for i in range(n - 2, -1, -1):
            if nums[i] <= nums[i + 1]:
                right[i] = right[i + 1] + 1

        ans = 1
        for i in range(n):
            # Replace nums[i] to extend the run that ends just before it
            if i > 0:
                ans = max(ans, left[i - 1] + 1)
            # Replace nums[i] to extend the run that starts just after it
            if i < n - 1:
                ans = max(ans, right[i + 1] + 1)
            # Replace nums[i] to bridge the runs on both sides
            if 0 < i < n - 1 and nums[i - 1] <= nums[i + 1]:
                ans = max(ans, left[i - 1] + 1 + right[i + 1])

        return min(ans, n)
```

## Solution — TypeScript

```typescript
function longestSubarray(nums: number[]): number {
  const n = nums.length;
  if (n <= 2) return n;

  // left[i]: longest non-decreasing run ending at i
  const left: number[] = new Array(n).fill(1);
  for (let i = 1; i < n; i++) {
    if (nums[i] >= nums[i - 1]) left[i] = left[i - 1] + 1;
  }

  // right[i]: longest non-decreasing run starting at i
  const right: number[] = new Array(n).fill(1);
  for (let i = n - 2; i >= 0; i--) {
    if (nums[i] <= nums[i + 1]) right[i] = right[i + 1] + 1;
  }

  let ans = 1;
  for (let i = 0; i < n; i++) {
    // Replace nums[i] to extend the run that ends just before it
    if (i > 0) ans = Math.max(ans, left[i - 1] + 1);
    // Replace nums[i] to extend the run that starts just after it
    if (i < n - 1) ans = Math.max(ans, right[i + 1] + 1);
    // Replace nums[i] to bridge the runs on both sides
    if (i > 0 && i < n - 1 && nums[i - 1] <= nums[i + 1]) {
      ans = Math.max(ans, left[i - 1] + 1 + right[i + 1]);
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

- **Prefix/suffix run lengths** are the standard tool for "change at most one element" subarray problems.
- Because the replacement value is free, the only condition for joining two runs is `nums[i - 1] <= nums[i + 1]`.
- Cap the answer at `n`. When the array is already non-decreasing, "extend by one" would otherwise count past the end of the array.
