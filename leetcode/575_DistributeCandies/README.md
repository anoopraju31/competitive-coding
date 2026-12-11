# 575. Distribute Candies

**Difficulty:** Easy
**Link:** [LeetCode 575](https://leetcode.com/problems/distribute-candies/)

## Problem

Alice has `n` candies, where the `i`th candy is of type `candyType[i]`. Her doctor has told her to eat only `n / 2` of them (`n` is always even). She wants to eat as many **different types** as she can within that limit.

Given the integer array `candyType` of length `n`, return the maximum number of different candy types she can eat if she eats only `n / 2` candies.

### Examples

```text
Input:  candyType = [1,1,2,2,3,3]
Output: 3
```

She can eat 6 / 2 = 3 candies, and there are exactly 3 types, so she has one of each.

```text
Input:  candyType = [1,1,2,3]
Output: 2
```

She can eat only 4 / 2 = 2 candies, so 2 types is the most possible, even though 3 exist.

```text
Input:  candyType = [6,6,6,6]
Output: 1
```

She can eat 2 candies, but there's only 1 type.

### Constraints

- `n == candyType.length`
- `2 <= n <= 10⁴`
- `n` is even.
- `-10⁵ <= candyType[i] <= 10⁵`

## Approach

Two limits apply to the answer:

1. **The eating limit:** she can eat at most `n / 2` candies, so she can't eat more than `n / 2` types.
2. **The variety limit:** she can't eat more types than actually exist, which is the number of distinct values in `candyType`.

The answer is the smaller of the two:

```
answer = min(distinct types, n / 2)
```

A `Set` counts the distinct types.

## Solution

```javascript
/**
 * @param {number[]} candyType
 * @return {number}
 */
var distributeCandies = function (candyType) {
  return Math.min(new Set(candyType).size, candyType.length / 2);
};
```

### Variant: stop early

If the array has many distinct types, counting can stop once `n / 2` types are found, because the answer can't go higher.

```javascript
var distributeCandies = function (candyType) {
  const limit = candyType.length / 2;
  const seen = new Set();
  for (const type of candyType) {
    seen.add(type);
    if (seen.size === limit) return limit;
  }
  return seen.size;
};
```

## Complexity

|       | Complexity | Notes                                                                              |
| ----- | ---------- | ---------------------------------------------------------------------------------- |
| Time  | **O(n)**   | One pass to fill the set                                                           |
| Space | **O(n)**   | The set holds up to `n` distinct types (at most `n / 2` in the early-stop version) |
