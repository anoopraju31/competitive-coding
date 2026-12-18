# [3500. Minimum Cost to Divide Array Into Subarrays](https://leetcode.com/problems/minimum-cost-to-divide-array-into-subarrays/)

**Difficulty:** Hard
**Topics:** Array, Dynamic Programming, Prefix Sum

---

## Problem

You are given two integer arrays, `nums` and `cost`, of the same size, and an integer `k`.

You can divide `nums` into subarrays. The cost of the **i-th** subarray (1-indexed), made up of the elements `nums[l..r]`, is:

```
(nums[0] + nums[1] + ... + nums[r] + k * i) * (cost[l] + cost[l + 1] + ... + cost[r])
```

> The first factor is the prefix sum of `nums` up to `r`, **not** the sum of the subarray itself.

Return the **minimum** total cost over all valid divisions.

### Example 1

```
Input: nums = [3,1,4], cost = [4,6,6], k = 1
Output: 110
```

**Explanation:** Divide into `[3, 1]` and `[4]`.

- `[3, 1]` (i = 1): `(3 + 1 + 1·1) · (4 + 6) = 50`
- `[4]` (i = 2): `(3 + 1 + 4 + 1·2) · 6 = 60`

Total = **110**.

### Example 2

```
Input: nums = [4,8,5,1,14,2,2,12,1], cost = [7,2,8,4,2,2,1,1,2], k = 7
Output: 985
```

**Explanation:** Divide into `[4, 8, 5, 1]`, `[14, 2, 2]` and `[12, 1]`.

- `[4, 8, 5, 1]` (i = 1): `(4 + 8 + 5 + 1 + 7·1) · (7 + 2 + 8 + 4) = 525`
- `[14, 2, 2]` (i = 2): `(18 + 14 + 2 + 2 + 7·2) · (2 + 2 + 1) = 250`
- `[12, 1]` (i = 3): `(36 + 12 + 1 + 7·3) · (1 + 2) = 210`

Total = **985**.

### Constraints

- `1 <= nums.length <= 1000`
- `cost.length == nums.length`
- `1 <= nums[i], cost[i] <= 1000`
- `1 <= k <= 1000`

---

## Intuition

The `k * i` term is the hard part. It depends on **how many subarrays came before**, so a plain DP over positions would also need to track the subarray index, which costs `O(n³)`.

### Removing the index with a suffix-sum trick

Split each subarray's cost into two parts:

```
P[r] · C(l..r)   +   k · i · C(l..r)
```

Now look only at the `k` part, summed over all subarrays. Subarray `i` adds its cost-sum `i` times. Count it another way: each subarray `j` adds **the total cost of itself and every subarray after it**, which is exactly the suffix sum of `cost` from its start `l_j`.

```
Σ  i · C(segment_i)   =   Σ  (C_total − C[l_j])
```

Check with Example 1: segments with costs `10` and `6`.
`1·10 + 2·6 = 22`, and `(16 − 0) + (16 − 10) = 22`. ✅

Each subarray's contribution now depends only on its own `l` and `r`, so a 1-D DP works.

## Approach

Let `P[i]` and `C[i]` be the prefix sums of `nums` and `cost` (1-indexed, with `P[0] = C[0] = 0`).

Let `dp[i]` be the minimum cost to divide the first `i` elements.

```
dp[0] = 0
dp[i] = min over 0 <= j < i of:
        dp[j] + P[i] · (C[i] − C[j]) + k · (C[n] − C[j])
```

Here the last subarray is `nums[j..i-1]`:

- `P[i] · (C[i] − C[j])` is its prefix-sum part.
- `k · (C[n] − C[j])` is its share of the `k · i` term, using the suffix-sum trick.

The answer is `dp[n]`.

---

## Solution — Python

```python
from typing import List


class Solution:
    def minimumCost(self, nums: List[int], cost: List[int], k: int) -> int:
        n = len(nums)

        # Prefix sums (1-indexed)
        P = [0] * (n + 1)
        C = [0] * (n + 1)
        for i in range(n):
            P[i + 1] = P[i] + nums[i]
            C[i + 1] = C[i] + cost[i]

        total_cost = C[n]
        dp = [0] + [float("inf")] * n

        for i in range(1, n + 1):
            best = float("inf")
            for j in range(i):
                # Last subarray is nums[j..i-1]
                val = dp[j] + P[i] * (C[i] - C[j]) + k * (total_cost - C[j])
                if val < best:
                    best = val
            dp[i] = best

        return dp[n]
```

## Solution — TypeScript

```typescript
function minimumCost(nums: number[], cost: number[], k: number): number {
  const n = nums.length;

  // Prefix sums (1-indexed)
  const P: number[] = new Array(n + 1).fill(0);
  const C: number[] = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) {
    P[i + 1] = P[i] + nums[i];
    C[i + 1] = C[i] + cost[i];
  }

  const totalCost = C[n];
  const dp: number[] = new Array(n + 1).fill(Infinity);
  dp[0] = 0;

  for (let i = 1; i <= n; i++) {
    for (let j = 0; j < i; j++) {
      // Last subarray is nums[j..i-1]
      const val = dp[j] + P[i] * (C[i] - C[j]) + k * (totalCost - C[j]);
      if (val < dp[i]) dp[i] = val;
    }
  }

  return dp[n];
}
```

> **Overflow check (TypeScript):** `P` and `C` are at most `10⁶`, so each product is at most about `10¹²`, and the total stays far below `Number.MAX_SAFE_INTEGER` (≈ `9·10¹⁵`). Plain `number` is safe.

---

## Complexity

|           |                                                 |
| --------- | ----------------------------------------------- |
| **Time**  | `O(n²)`: about 5·10⁵ transitions for `n = 1000` |
| **Space** | `O(n)`: for the prefix sums and `dp`            |

### Going further: `O(n log n)` or `O(n)`

Expand the transition:

```
dp[i] = P[i]·C[i] + k·C[n] + min_j ( dp[j] − C[j]·(P[i] + k) )
```

For each `j`, this is a line with slope `−C[j]` and intercept `dp[j]`, evaluated at `x = P[i] + k`. Both the slopes and the query points move in one direction, so a **Convex Hull Trick** (monotone deque) brings it down to `O(n)`. With `n ≤ 1000` that isn't needed, but it's the standard follow-up.

## Key Takeaways

- When a cost depends on a subarray's **index** `i`, try rewriting `Σ i · w_i` as a **sum of suffix sums**. That removes the index from the DP state.
- After that, this is a standard "partition the prefix" DP: `dp[i] = min over j of dp[j] + cost(j, i)`.
- A transition that is linear in a quantity of `j` is a sign that the Convex Hull Trick can speed it up.
