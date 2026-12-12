# 3732. Maximum Product of Three Elements After One Replacement

**Difficulty:** Medium  
**Link:** [LeetCode 3732](https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/)

---

## Problem

You are given an integer array `nums`.

You must replace **exactly one** element in the array with any integer value in the range `[-10⁵, 10⁵]` (inclusive).

After performing this single replacement, determine the **maximum** possible product of any three elements at **distinct indices** from the modified array.

Return an integer denoting the maximum product achievable.

### Example 1

```
Input:  nums = [-5,7,0]
Output: 3500000
```

Replacing `0` with `-10⁵` gives `[-5, 7, -10⁵]`, whose product is `(-5) * 7 * (-10⁵) = 3500000`.

### Example 2

```
Input:  nums = [-4,-2,-1,-3]
Output: 1200000
```

Two ways to reach the maximum:

- `[-4, -2, -3]` → replace `-2` with `10⁵` → `(-4) * 10⁵ * (-3) = 1200000`
- `[-4, -1, -3]` → replace `-1` with `10⁵` → `(-4) * 10⁵ * (-3) = 1200000`

### Example 3

```
Input:  nums = [0,10,0]
Output: 0
```

Whatever you replace, a `0` stays in the array, so every product of the three elements is `0`.

### Constraints

- `3 <= nums.length <= 10⁵`
- `-10⁵ <= nums[i] <= 10⁵`

---

## Approach: Greedy (two largest absolute values)

### Key observations

1. **The replaced element should be one of the three.** It can be set to ±10⁵. No original element has a larger absolute value, so using the replaced slot never makes the product worse.
2. **Its sign is free.** For the other two chosen elements `a` and `b`, choose `+10⁵` or `-10⁵` so the product is positive. The result is `10⁵ · |a| · |b|`.
3. **Maximize `|a| · |b|`.** Take the two elements with the largest absolute values. Replace any other index (or, when `n = 3`, the third element).

### Formula

```
answer = 10⁵ × (largest |x|) × (second-largest |x|)
```

Check against the examples:

| `nums`          | Top two ` | x                       | `   | Result |
| --------------- | --------- | ----------------------- | --- | ------ |
| `[-5, 7, 0]`    | 7, 5      | `10⁵ × 7 × 5 = 3500000` |
| `[-4,-2,-1,-3]` | 4, 3      | `10⁵ × 4 × 3 = 1200000` |
| `[0, 10, 0]`    | 10, 0     | `10⁵ × 10 × 0 = 0`      |

### Algorithm

1. Track the two largest absolute values `m1 ≥ m2` in a single pass.
2. Return `m1 * m2 * 100000`.

---

## Complexity

|           |                                 |
| --------- | ------------------------------- |
| **Time**  | `O(n)`: one pass over the array |
| **Space** | `O(1)`                          |

---

## Code

### Python

```python
class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        m1 = m2 = 0
        for x in nums:
            x = abs(x)
            if x > m1:
                m1, m2 = x, m1
            elif x > m2:
                m2 = x
        return m1 * m2 * 100000
```

### C++

```cpp
class Solution {
public:
    long long maxProduct(vector<int>& nums) {
        long long m1 = 0, m2 = 0;
        for (int v : nums) {
            long long x = llabs(v);
            if (x > m1) { m2 = m1; m1 = x; }
            else if (x > m2) m2 = x;
        }
        return m1 * m2 * 100000LL;
    }
};
```

### Java

```java
class Solution {
    public long maxProduct(int[] nums) {
        long m1 = 0, m2 = 0;
        for (int v : nums) {
            long x = Math.abs((long) v);
            if (x > m1) { m2 = m1; m1 = x; }
            else if (x > m2) m2 = x;
        }
        return m1 * m2 * 100000L;
    }
}
```

---

## Notes

- **Overflow:** the answer can reach `10⁵ × 10⁵ × 10⁵ = 10¹⁵`. In C++ and Java, use a 64-bit type (`long long` / `long`).
- **Zeros:** when the second-largest absolute value is `0`, the answer is `0` (Example 3). The formula covers this case without extra code.
