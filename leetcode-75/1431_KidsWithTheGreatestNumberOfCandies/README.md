# 1431. Kids With the Greatest Number of Candies

**Difficulty:** Easy
**Topics:** Array
**Link:** [LeetCode 1431](https://leetcode.com/problems/kids-with-the-greatest-number-of-candies/)

---

## Problem

There are `n` kids with candies. You are given an integer array `candies`, where each `candies[i]` represents the number of candies the `ith` kid has, and an integer `extraCandies`, denoting the number of extra candies that you have.

Return a boolean array `result` of length `n`, where `result[i]` is `true` if, after giving the `ith` kid all the `extraCandies`, they will have the greatest number of candies among all the kids, or `false` otherwise.

Note that multiple kids can have the greatest number of candies.

### Example 1

```
Input: candies = [2,3,5,1,3], extraCandies = 3
Output: [true,true,true,false,true]
Explanation: If you give all extraCandies to:
- Kid 1, they will have 2 + 3 = 5 candies, which is the greatest among the kids.
- Kid 2, they will have 3 + 3 = 6 candies, which is the greatest among the kids.
- Kid 3, they will have 5 + 3 = 8 candies, which is the greatest among the kids.
- Kid 4, they will have 1 + 3 = 4 candies, which is not the greatest among the kids.
- Kid 5, they will have 3 + 3 = 6 candies, which is the greatest among the kids.
```

### Example 2

```
Input: candies = [4,2,1,1,2], extraCandies = 1
Output: [true,false,false,false,false]
Explanation: There is only 1 extra candy.
Kid 1 will always have the greatest number of candies, even if a different kid is given the extra candy.
```

### Example 3

```
Input: candies = [12,1,12], extraCandies = 10
Output: [true,false,true]
```

### Constraints

- `n == candies.length`
- `2 <= n <= 100`
- `1 <= candies[i] <= 100`
- `1 <= extraCandies <= 50`

---

## Intuition

Only one kid gets the extras at a time, and everyone else keeps their original count. So kid `i` ends up with the most candies exactly when:

```
candies[i] + extraCandies >= max(candies)
```

The current maximum is the only number kid `i` has to beat (or tie). We find it once, then check every kid against it.

> Why `>=` and not `>`? Ties count, because the problem says multiple kids can have the greatest number. Also, if kid `i` already holds the max, the extras only add to it.

---

## Approach: Find the Max, Then Compare

1. Compute `maxCandies = max(candies)` in one pass.
2. For each kid, set `result[i] = candies[i] + extraCandies >= maxCandies`.
3. Return `result`.

### Walkthrough (Example 1: `extraCandies = 3`, `max = 5`)

| Kid | candies[i] | + extra | ≥ 5? |
| :-: | :--------: | :-----: | :--: |
|  1  |     2      |    5    |  ✅  |
|  2  |     3      |    6    |  ✅  |
|  3  |     5      |    8    |  ✅  |
|  4  |     1      |    4    |  ❌  |
|  5  |     3      |    6    |  ✅  |

Result: `[true, true, true, false, true]`

---

## Solution — TypeScript

```typescript
function kidsWithCandies(candies: number[], extraCandies: number): boolean[] {
  const maxCandies = Math.max(...candies);

  return candies.map((c) => c + extraCandies >= maxCandies);
}
```

### Alternative (TypeScript) — Explicit Loops

```typescript
function kidsWithCandies(candies: number[], extraCandies: number): boolean[] {
  let maxCandies = 0;
  for (const c of candies) {
    if (c > maxCandies) maxCandies = c;
  }

  const result: boolean[] = new Array(candies.length);
  for (let i = 0; i < candies.length; i++) {
    result[i] = candies[i] + extraCandies >= maxCandies;
  }

  return result;
}
```

> `Math.max(...candies)` spreads the array into function arguments. That's fine for `n <= 100`, but very large arrays can hit the engine's argument limit. The explicit loop avoids that.

---

## Solution — Python

```python
from typing import List


class Solution:
    def kidsWithCandies(self, candies: List[int], extraCandies: int) -> List[bool]:
        max_candies = max(candies)

        return [c + extraCandies >= max_candies for c in candies]
```

### Alternative (Python) — Explicit Loops

```python
from typing import List


class Solution:
    def kidsWithCandies(self, candies: List[int], extraCandies: int) -> List[bool]:
        max_candies = 0
        for c in candies:
            if c > max_candies:
                max_candies = c

        result = []
        for c in candies:
            result.append(c + extraCandies >= max_candies)

        return result
```

---

## Complexity Analysis

| Approach               | Time | Space                    |
| ---------------------- | ---- | ------------------------ |
| Find max, then compare | O(n) | O(1) extra (O(n) output) |

Two passes over the array: one to find the maximum, one to build the result. Apart from the output array, only one variable is used.

---

## Edge Cases

| `candies`     | `extraCandies` | Output                | Reason                                   |
| ------------- | :------------: | --------------------- | ---------------------------------------- |
| `[1, 1]`      |       1        | `[true, true]`        | Everyone ties at the max already         |
| `[12, 1, 12]` |       10       | `[true, false, true]` | Two kids share the max; 1 + 10 = 11 < 12 |
| `[1, 100]`    |       50       | `[false, true]`       | 1 + 50 = 51 still short of 100           |
| `[50, 100]`   |       50       | `[true, true]`        | 50 + 50 = 100 ties the max → `true`      |

---

## Key Takeaways

- Each kid only has to match the **current maximum**, because no one else gets extra candies at the same time.
- Use `>=`, not `>`: ties count as having the greatest number.
- Compute the max **once** up front instead of rescanning the array for every kid; that turns O(n²) into O(n).
