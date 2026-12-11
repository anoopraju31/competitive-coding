# 645. Set Mismatch

**Difficulty:** Easy
**Link:** [LeetCode 645](https://leetcode.com/problems/set-mismatch/)

## Problem

A set `s` originally contained every number from `1` to `n`. Because of an error, one number was overwritten by a copy of another number. As a result, one number appears **twice** and another is **missing**.

Given the integer array `nums` showing the set after the error, return `[duplicate, missing]`.

### Examples

```text
Input:  nums = [1,2,2,4]
Output: [2,3]
```

`2` appears twice and `3` is missing.

```text
Input:  nums = [1,1]
Output: [1,2]
```

`1` appears twice and `2` is missing.

### Constraints

- `2 <= nums.length <= 10⁴`
- `1 <= nums[i] <= 10⁴`

## Approach

Every value is between `1` and `n`, so a plain array can count how often each value appears. No hash map is needed.

1. **Count:** create `count` of size `n + 1`, then increment `count[x]` for every `x` in `nums`.
2. **Scan 1…n:**
   - a value with count `2` is the **duplicate**;
   - a value with count `0` is the **missing** number.

## Solution

```javascript
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findErrorNums = function (nums) {
  const n = nums.length;
  const count = new Uint16Array(n + 1);

  for (const x of nums) count[x]++;

  let duplicate = 0;
  let missing = 0;
  for (let v = 1; v <= n; v++) {
    if (count[v] === 2) duplicate = v;
    else if (count[v] === 0) missing = v;
  }

  return [duplicate, missing];
};
```

`Uint16Array` is a compact, zero-filled typed array. Its entries can hold values up to 65535, and no count here can be greater than 2.

### Alternative: math (O(1) extra space)

Let `dup` be the duplicate and `miss` the missing number. Compare `nums` with the correct set `1…n`:

- Sum: `sum(nums) − n(n+1)/2 = dup − miss`
- Sum of squares: `sumSq(nums) − n(n+1)(2n+1)/6 = dup² − miss² = (dup − miss)(dup + miss)`

Dividing the second difference by the first gives `dup + miss`. With both `dup − miss` and `dup + miss` known, each number can be solved for.

```javascript
var findErrorNums = function (nums) {
  const n = nums.length;
  let diff = (-n * (n + 1)) / 2; // ends as dup - miss
  let sqDiff = (-n * (n + 1) * (2 * n + 1)) / 6; // ends as dup² - miss²

  for (const x of nums) {
    diff += x;
    sqDiff += x * x;
  }

  const total = sqDiff / diff; // dup + miss
  const dup = (diff + total) / 2;
  const miss = (total - diff) / 2;
  return [dup, miss];
};
```

`diff` is never 0, because the duplicate and the missing number are always different. For `n ≤ 10⁴`, the sum of squares is about 3.3 × 10¹¹, well within JavaScript's exactly representable integer range (2⁵³).

## Complexity

| Approach                    | Time     | Space    |
| --------------------------- | -------- | -------- |
| Counting array              | **O(n)** | O(n)     |
| Math (sum + sum of squares) | **O(n)** | **O(1)** |
