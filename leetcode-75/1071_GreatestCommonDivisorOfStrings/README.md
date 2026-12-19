# 1071. Greatest Common Divisor of Strings

**Difficulty:** Easy
**Topics:** Math, String
**Link:** [LeetCode 1071](https://leetcode.com/problems/greatest-common-divisor-of-strings/)

---

## Problem

For two strings `s` and `t`, we say "`t` divides `s`" if and only if `s = t + t + t + ... + t + t` (i.e., `t` is concatenated with itself one or more times).

Given two strings `str1` and `str2`, return the largest string `x` such that `x` divides both `str1` and `str2`.

### Example 1

```
Input: str1 = "ABCABC", str2 = "ABC"
Output: "ABC"
```

### Example 2

```
Input: str1 = "ABABAB", str2 = "ABAB"
Output: "AB"
```

### Example 3

```
Input: str1 = "LEET", str2 = "CODE"
Output: ""
```

### Example 4

```
Input: str1 = "AAAAAB", str2 = "AAA"
Output: ""
```

### Constraints

- `1 <= str1.length, str2.length <= 1000`
- `str1` and `str2` consist of English uppercase letters.

---

## Intuition

**Step 1: Does any common divisor exist?**
If some `x` divides both strings, then `str1 = x·a` and `str2 = x·b` (repeated `a` and `b` times). Then:

```
str1 + str2 = x·(a + b) = str2 + str1
```

So a common divisor can exist **only if** `str1 + str2 === str2 + str1`. The reverse is also true: if the two concatenations are equal, both strings are repeats of one common string.

**Step 2: How long is the largest one?**
Once a common divisor exists, the largest one has length `gcd(len(str1), len(str2))`, the same idea as the GCD of two numbers. Since it must also be a prefix of both strings, the answer is:

```
str1[0 : gcd(len1, len2)]
```

### Check on the examples

| str1     | str2   | str1+str2 == str2+str1? | gcd(len) | Answer |
| -------- | ------ | :---------------------: | :------: | ------ |
| `ABCABC` | `ABC`  |           ✅            |    3     | `ABC`  |
| `ABABAB` | `ABAB` |           ✅            |    2     | `AB`   |
| `LEET`   | `CODE` |           ❌            |    —     | `""`   |
| `AAAAAB` | `AAA`  |           ❌            |    —     | `""`   |

---

## Approach: Concatenation Check + GCD

1. If `str1 + str2 !== str2 + str1`, return `""`.
2. Compute `g = gcd(str1.length, str2.length)` with the Euclidean algorithm.
3. Return the first `g` characters of `str1`.

---

## Solution — TypeScript

```typescript
function gcdOfStrings(str1: string, str2: string): string {
  // A common divisor exists only if the order of concatenation doesn't matter
  if (str1 + str2 !== str2 + str1) return "";

  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

  return str1.slice(0, gcd(str1.length, str2.length));
}
```

### Alternative (TypeScript) — Brute Force Over Candidate Lengths

Try lengths from largest to smallest; a candidate must divide both lengths and rebuild both strings.

```typescript
function gcdOfStrings(str1: string, str2: string): string {
  const len1 = str1.length;
  const len2 = str2.length;

  for (let k = Math.min(len1, len2); k >= 1; k--) {
    if (len1 % k !== 0 || len2 % k !== 0) continue;

    const candidate = str1.slice(0, k);
    if (
      candidate.repeat(len1 / k) === str1 &&
      candidate.repeat(len2 / k) === str2
    ) {
      return candidate;
    }
  }

  return "";
}
```

---

## Solution — Python

```python
from math import gcd


class Solution:
    def gcdOfStrings(self, str1: str, str2: str) -> str:
        # A common divisor exists only if the order of concatenation doesn't matter
        if str1 + str2 != str2 + str1:
            return ""

        return str1[: gcd(len(str1), len(str2))]
```

### Alternative (Python) — Brute Force Over Candidate Lengths

```python
class Solution:
    def gcdOfStrings(self, str1: str, str2: str) -> str:
        len1, len2 = len(str1), len(str2)

        for k in range(min(len1, len2), 0, -1):
            if len1 % k or len2 % k:
                continue

            candidate = str1[:k]
            if candidate * (len1 // k) == str1 and candidate * (len2 // k) == str2:
                return candidate

        return ""
```

---

## Complexity Analysis

| Approach                  | Time                   | Space    |
| ------------------------- | ---------------------- | -------- |
| Concatenation check + GCD | O(m + n)               | O(m + n) |
| Brute force over lengths  | O(min(m, n) · (m + n)) | O(m + n) |

Here `m = str1.length` and `n = str2.length`. The GCD step itself is O(log(min(m, n))); the string concatenation and comparison dominate.

---

## Edge Cases

| `str1`     | `str2`        | Output  | Reason                                      |
| ---------- | ------------- | ------- | ------------------------------------------- |
| `"A"`      | `"A"`         | `"A"`   | Identical strings divide each other         |
| `"AAAA"`   | `"AA"`        | `"AA"`  | gcd(4, 2) = 2                               |
| `"ABAB"`   | `"BABA"`      | `""`    | Same letters, but no shared repeating unit  |
| `"AAAAAB"` | `"AAA"`       | `""`    | The `B` breaks the pattern                  |
| `"ABC"`    | `"ABCABCABC"` | `"ABC"` | The shorter string itself can be the answer |

---

## Key Takeaways

- `str1 + str2 === str2 + str1` is a quick way to test whether both strings are built from the same repeating unit.
- Once that holds, the answer's length is just the **numeric GCD** of the two lengths.
- The Euclidean algorithm `gcd(a, b) = gcd(b, a % b)` is worth knowing by heart; Python has it built in as `math.gcd`.
