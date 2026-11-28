# 1385. Find the Distance Value Between Two Arrays

**Difficulty:** Easy

[View on LeetCode](https://leetcode.com/problems/find-the-distance-value-between-two-arrays/)

## Problem

Given integer arrays `arr1` and `arr2` and an integer `d`, an element `arr1[i]` is **far** if every `arr2[j]` satisfies `|arr1[i] - arr2[j]| > d`. Return the number of far elements in `arr1` (the distance value).

## Examples

| `arr1`        | `arr2`               | `d` | Output | Far elements |
| ------------- | -------------------- | --- | ------ | ------------ |
| `[4,5,8]`     | `[10,9,1,8]`         | 2   | `2`    | 4, 5         |
| `[1,4,2,3]`   | `[-4,-3,6,10,20,30]` | 3   | `2`    | 1, 2         |
| `[2,1,100,3]` | `[-5,-2,10,-3,7]`    | 6   | `1`    | 100          |

## Constraints

- `1 <= arr1.length, arr2.length <= 500`
- `-1000 <= arr1[i], arr2[j] <= 1000`
- `0 <= d <= 100`

## Approach

An element `x` is far if no value of `arr2` falls in the range `[x - d, x + d]`.

1. Sort a copy of `arr2`.
2. For each `x`, binary search for the first value `>= x - d`.
3. If no such value exists, or it is greater than `x + d`, count `x`.

## Solution (TypeScript)

```typescript
function findTheDistanceValue(
  arr1: number[],
  arr2: number[],
  d: number,
): number {
  const sorted = [...arr2].sort((a, b) => a - b);
  let count = 0;

  for (const x of arr1) {
    let left = 0;
    let right = sorted.length;

    // Find the first element >= x - d
    while (left < right) {
      const mid = (left + right) >> 1;
      if (sorted[mid] < x - d) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }

    if (left === sorted.length || sorted[left] > x + d) {
      count++;
    }
  }

  return count;
}
```

## Complexity

Let `n = arr1.length` and `m = arr2.length`.

- **Time:** O((n + m) log m)
- **Space:** O(m) for the sorted copy

## Alternative: Brute Force

Runs in O(n × m) time and O(n) space, which is fine for these constraints.

```typescript
function findTheDistanceValue(
  arr1: number[],
  arr2: number[],
  d: number,
): number {
  return arr1.filter((x) => arr2.every((y) => Math.abs(x - y) > d)).length;
}
```
