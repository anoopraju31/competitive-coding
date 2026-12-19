# 1768. Merge Strings Alternately

**Difficulty:** Easy
**Topics:** Two Pointers, String
**Link:** [LeetCode 1768](https://leetcode.com/problems/merge-strings-alternately/)

---

## Problem

You are given two strings `word1` and `word2`. Merge the strings by adding letters in alternating order, starting with `word1`. If a string is longer than the other, append the additional letters onto the end of the merged string.

Return the merged string.

### Example 1

```
Input: word1 = "abc", word2 = "pqr"
Output: "apbqcr"
Explanation: The merged string will be merged as so:
word1:  a   b   c
word2:    p   q   r
merged: a p b q c r
```

### Example 2

```
Input: word1 = "ab", word2 = "pqrs"
Output: "apbqrs"
Explanation: Notice that as word2 is longer, "rs" is appended to the end.
word1:  a   b
word2:    p   q   r   s
merged: a p b q   r   s
```

### Example 3

```
Input: word1 = "abcd", word2 = "pq"
Output: "apbqcd"
Explanation: Notice that as word1 is longer, "cd" is appended to the end.
word1:  a   b   c   d
word2:    p   q
merged: a p b q c   d
```

### Constraints

- `1 <= word1.length, word2.length <= 100`
- `word1` and `word2` consist of lowercase English letters.

---

## Intuition

Read both strings side by side with one index `i`. At each step, take `word1[i]` (if it exists), then `word2[i]` (if it exists). Once the shorter string runs out, the bounds check skips it, so the rest of the longer string is added on its own.

---

## Approach: Single Index Up to the Longer Length

1. Let `n = max(word1.length, word2.length)`.
2. For `i` from `0` to `n - 1`:
   - If `i < word1.length`, append `word1[i]`.
   - If `i < word2.length`, append `word2[i]`.
3. Join the collected characters and return the result.

Collecting characters in an array and joining once at the end avoids building many intermediate strings.

### Walkthrough (Example 2: `"ab"`, `"pqrs"`)

| i   | word1[i] | word2[i] | merged so far |
| --- | :------: | :------: | ------------- |
| 0   |   `a`    |   `p`    | `ap`          |
| 1   |   `b`    |   `q`    | `apbq`        |
| 2   |    —     |   `r`    | `apbqr`       |
| 3   |    —     |   `s`    | `apbqrs`      |

---

## Solution — TypeScript

```typescript
function mergeAlternately(word1: string, word2: string): string {
  const result: string[] = [];
  const n = Math.max(word1.length, word2.length);

  for (let i = 0; i < n; i++) {
    if (i < word1.length) result.push(word1[i]);
    if (i < word2.length) result.push(word2[i]);
  }

  return result.join("");
}
```

### Alternative (TypeScript) — Merge Common Part, Then Append the Rest

```typescript
function mergeAlternately(word1: string, word2: string): string {
  const m = Math.min(word1.length, word2.length);
  let result = "";

  for (let i = 0; i < m; i++) {
    result += word1[i] + word2[i];
  }

  // Only one of these slices is non-empty
  return result + word1.slice(m) + word2.slice(m);
}
```

---

## Solution — Python

```python
class Solution:
    def mergeAlternately(self, word1: str, word2: str) -> str:
        result = []
        n = max(len(word1), len(word2))

        for i in range(n):
            if i < len(word1):
                result.append(word1[i])
            if i < len(word2):
                result.append(word2[i])

        return "".join(result)
```

### Alternative (Python) — `zip_longest`

```python
from itertools import zip_longest


class Solution:
    def mergeAlternately(self, word1: str, word2: str) -> str:
        return "".join(a + b for a, b in zip_longest(word1, word2, fillvalue=""))
```

---

## Complexity Analysis

| Approach                    | Time     | Space    |
| --------------------------- | -------- | -------- |
| Single index (array + join) | O(m + n) | O(m + n) |
| Common part + append rest   | O(m + n) | O(m + n) |
| `zip_longest` (Python)      | O(m + n) | O(m + n) |

Here `m = word1.length` and `n = word2.length`. The output itself has length `m + n`, so O(m + n) space is the minimum needed.

---

## Edge Cases

| `word1` | `word2` | Output   | Reason                          |
| ------- | ------- | -------- | ------------------------------- |
| `"a"`   | `"b"`   | `"ab"`   | Smallest input; one letter each |
| `"a"`   | `"bcd"` | `"abcd"` | `word2` longer; `"cd"` appended |
| `"abc"` | `"x"`   | `"axbc"` | `word1` longer; `"bc"` appended |
| `"ab"`  | `"cd"`  | `"acbd"` | Equal lengths; pure alternation |

---

## Key Takeaways

- One index up to the **longer** length, with bounds checks, handles uneven lengths without a separate tail step.
- Build output with an array and `join` instead of repeated string `+=` for cleaner performance.
- Python's `itertools.zip_longest` with `fillvalue=""` turns this into a one-liner.
