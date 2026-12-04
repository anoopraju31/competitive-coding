# 3884. First Matching Character From Both Ends

**Difficulty:** Easy
**Link:** [LeetCode 3884](https://leetcode.com/problems/first-matching-character-from-both-ends/)

## Problem

Given a string `s` of length `n` (lowercase English letters), return the **smallest index `i`** such that

```
s[i] == s[n - i - 1]
```

If no such index exists, return `-1`.

### Examples

| Input       | Output | Why                                                |
| ----------- | ------ | -------------------------------------------------- |
| `"abcacbd"` | `1`    | `s[1] = 'b'` and `s[5] = 'b'`                      |
| `"abc"`     | `1`    | At `i = 1` both positions are the middle character |
| `"abcdab"`  | `-1`   | No mirrored pair matches                           |

### Constraints

- `1 <= n == s.length <= 100`
- `s` consists of lowercase English letters.

## Approach: Two Pointers From Both Ends

Compare each character with its mirror: `s[0]` with `s[n-1]`, `s[1]` with `s[n-2]`, and so on. The first index where they match is the answer.

### Why we only need to check the first half

The condition is symmetric. If index `i` matches, so does its mirror `j = n - 1 - i`, and one of the two is always `<= (n - 1) / 2`. So the smallest valid index, if one exists, lies in the first half (including the middle).

A useful consequence: when `n` is **odd**, the middle index `n / 2` compares a character with itself, so it always matches. The answer can only be `-1` when `n` is **even** and no mirrored pair is equal.

### Steps

1. Let `n = len(s)`.
2. For `i` from `0` to `(n - 1) / 2`:
   - If `s[i] == s[n - 1 - i]`, return `i`.
3. Return `-1`.

## Solutions

### Python

```python
class Solution:
    def firstMatchingIndex(self, s: str) -> int:
        n = len(s)
        for i in range((n + 1) // 2):
            if s[i] == s[n - 1 - i]:
                return i
        return -1
```

### Java

```java
class Solution {
    public int firstMatchingIndex(String s) {
        int n = s.length();
        for (int i = 0; i <= (n - 1) / 2; i++) {
            if (s.charAt(i) == s.charAt(n - 1 - i)) {
                return i;
            }
        }
        return -1;
    }
}
```

### C++

```cpp
class Solution {
public:
    int firstMatchingIndex(string s) {
        int n = s.size();
        for (int i = 0; i <= (n - 1) / 2; i++) {
            if (s[i] == s[n - 1 - i]) {
                return i;
            }
        }
        return -1;
    }
};
```

> Note: the method name may differ from the LeetCode starter code; keep the body and use the signature LeetCode gives you.

## Dry Run

`s = "abcacbd"`, `n = 7`

| i   | s[i] | s[n-1-i] | Match?             |
| --- | ---- | -------- | ------------------ |
| 0   | `a`  | `d`      | No                 |
| 1   | `b`  | `b`      | **Yes → return 1** |

`s = "abcdab"`, `n = 6`

| i   | s[i] | s[n-1-i] | Match? |
| --- | ---- | -------- | ------ |
| 0   | `a`  | `b`      | No     |
| 1   | `b`  | `a`      | No     |
| 2   | `c`  | `d`      | No     |

Loop ends → return `-1`.

## Complexity

|           |                                         |
| --------- | --------------------------------------- |
| **Time**  | `O(n)`: at most `n / 2 + 1` comparisons |
| **Space** | `O(1)`: only a loop index               |

## Edge Cases

- **`n = 1`**: the only index is its own mirror, so the answer is `0`.
- **Odd length**: always has an answer (at worst the middle index).
- **Even length, no matching pair**: returns `-1`.
- **Palindrome**: returns `0`, since `s[0] == s[n-1]`.
