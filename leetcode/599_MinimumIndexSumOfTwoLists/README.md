# 599. Minimum Index Sum of Two Lists

**Difficulty:** Easy
**Link:** [LeetCode 599](https://leetcode.com/problems/minimum-index-sum-of-two-lists/)

## Problem

Given two arrays of strings `list1` and `list2`, find the **common strings with the least index sum**.

- A **common string** appears in both `list1` and `list2`.
- If a common string is at `list1[i]` and `list2[j]`, its **index sum** is `i + j`.

Return all common strings whose index sum is the smallest, in any order.

### Examples

```text
Input:  list1 = ["Shogun","Tapioca Express","Burger King","KFC"]
        list2 = ["Piatti","The Grill at Torrey Pines","Hungry Hunter Steakhouse","Shogun"]
Output: ["Shogun"]
```

"Shogun" is the only common string.

```text
Input:  list1 = ["Shogun","Tapioca Express","Burger King","KFC"]
        list2 = ["KFC","Shogun","Burger King"]
Output: ["Shogun"]
```

"Shogun" has index sum 0 + 1 = 1, which is lower than "KFC" (3 + 0 = 3) and "Burger King" (2 + 2 = 4).

```text
Input:  list1 = ["happy","sad","good"]
        list2 = ["sad","happy","good"]
Output: ["sad","happy"]
```

"happy" (0 + 1 = 1) and "sad" (1 + 0 = 1) tie for the minimum; "good" (2 + 2 = 4) does not.

### Constraints

- `1 <= list1.length, list2.length <= 1000`
- `1 <= list1[i].length, list2[i].length <= 30`
- `list1[i]` and `list2[i]` consist of spaces `' '` and English letters.
- All strings in `list1` are unique, and all strings in `list2` are unique.
- There is at least one common string between `list1` and `list2`.

## Approach

1. **Index the first list:** build a `Map` from each string in `list1` to its index `i`. Lookups then take O(1).
2. **Scan the second list:** for each `list2[j]` found in the map, compute `sum = i + j`.
   - If `sum` is smaller than the best so far, start a new result list with this string.
   - If `sum` equals the best, add the string to the result list (this keeps ties).
3. **Stop early:** once `j` alone is greater than the best sum, no later string can beat it, because `i >= 0`. Breaking out of the loop there skips the rest of `list2`.

## Solution

```javascript
/**
 * @param {string[]} list1
 * @param {string[]} list2
 * @return {string[]}
 */
var findRestaurant = function (list1, list2) {
  const indexOf = new Map();
  for (let i = 0; i < list1.length; i++) {
    indexOf.set(list1[i], i);
  }

  let minSum = Infinity;
  let result = [];

  for (let j = 0; j < list2.length; j++) {
    if (j > minSum) break; // no later string can have a smaller sum

    const i = indexOf.get(list2[j]);
    if (i === undefined) continue;

    const sum = i + j;
    if (sum < minSum) {
      minSum = sum;
      result = [list2[j]];
    } else if (sum === minSum) {
      result.push(list2[j]);
    }
  }

  return result;
};
```

### Why `i === undefined` and not `!i`

The index `0` is falsy in JavaScript. A check like `if (!i) continue` would wrongly skip a common string found at `list1[0]`, which is exactly the case in Examples 1 and 2.

## Complexity

Let `n = list1.length`, `m = list2.length`, and `k` = maximum string length (≤ 30).

|       | Complexity         | Notes                                                |
| ----- | ------------------ | ---------------------------------------------------- |
| Time  | **O((n + m) · k)** | One pass over each list; hashing a string costs O(k) |
| Space | **O(n · k)**       | The map stores every string from `list1`             |
