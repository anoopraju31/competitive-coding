# 1961. Check If String Is a Prefix of Array

**Difficulty:** Easy
**Topics:** Array, Two Pointers, String
**Link:** [LeetCode 1961](https://leetcode.com/problems/check-if-string-is-a-prefix-of-array/)

---

## Problem

Given a string `s` and an array of strings `words`, determine whether `s` is a **prefix string** of `words`.

A string `s` is a prefix string of `words` if `s` can be made by concatenating the first `k` strings in `words` for some positive `k` no larger than `words.length`.

Return `true` if `s` is a prefix string of `words`, or `false` otherwise.

### Example 1

```
Input: s = "iloveleetcode", words = ["i","love","leetcode","apples"]
Output: true
Explanation:
s can be made by concatenating "i", "love", and "leetcode" together.
```

### Example 2

```
Input: s = "iloveleetcode", words = ["apples","i","love","leetcode"]
Output: false
Explanation:
It is impossible to make s using a prefix of arr.
```

### Constraints

- `1 <= words.length <= 100`
- `1 <= words[i].length <= 20`
- `1 <= s.length <= 1000`
- `words[i]` and `s` consist of only lowercase English letters.

---

## Intuition

`s` must equal `words[0] + words[1] + ... + words[k-1]` for some `k`. So we can walk through `words` in order, keeping a pointer `pos` into `s`:

- Each word must match `s` exactly, starting at `pos`.
- If it matches, move `pos` forward by the word's length.
- If `pos` lands exactly on `s.length`, the whole of `s` has been built, so the answer is `true`.
- If a word doesn't match (or runs past the end of `s`), no later `k` can work, so the answer is `false`.

A key subtlety: `s` must be consumed **exactly** at a word boundary. For `s = "a"` and `words = ["aa"]`, `"aa"` starts with `"a"` but `s` is not formed by whole words, so the answer is `false`.

---

## Approach: Two Pointers (no extra string building)

1. Set `pos = 0`.
2. For each `word` in `words`:
   - If `s` does not contain `word` starting at `pos`, return `false`.
     (This also covers the case where `word` would run past the end of `s`.)
   - Advance `pos += word.length`.
   - If `pos == s.length`, return `true`.
3. If the loop ends without `pos` reaching `s.length`, all words were used and `s` is still longer, so return `false`.

### Walkthrough (Example 1)

| word       | pos before | matches at pos? | pos after |   pos == 13?   |
| ---------- | ---------: | :-------------: | --------: | :------------: |
| `i`        |          0 |       ✅        |         1 |       no       |
| `love`     |          1 |       ✅        |         5 |       no       |
| `leetcode` |          5 |       ✅        |        13 | **yes → true** |

---

## Solution — TypeScript

```typescript
function isPrefixString(s: string, words: string[]): boolean {
  let pos = 0;

  for (const word of words) {
    // Word must match s exactly at the current position
    if (!s.startsWith(word, pos)) return false;

    pos += word.length;

    // s fully built from whole words
    if (pos === s.length) return true;
  }

  // Ran out of words before covering all of s
  return false;
}
```

### Alternative (TypeScript) — Build and Compare

```typescript
function isPrefixString(s: string, words: string[]): boolean {
  let built = "";

  for (const word of words) {
    built += word;
    if (built.length >= s.length) return built === s;
  }

  return false;
}
```

---

## Solution — Python

```python
from typing import List


class Solution:
    def isPrefixString(self, s: str, words: List[str]) -> bool:
        pos = 0

        for word in words:
            # Word must match s exactly at the current position
            if not s.startswith(word, pos):
                return False

            pos += len(word)

            # s fully built from whole words
            if pos == len(s):
                return True

        # Ran out of words before covering all of s
        return False
```

### Alternative (Python) — Build and Compare

```python
from typing import List


class Solution:
    def isPrefixString(self, s: str, words: List[str]) -> bool:
        built = ""

        for word in words:
            built += word
            if len(built) >= len(s):
                return built == s

        return False
```

---

## Complexity Analysis

| Approach          | Time   | Space |
| ----------------- | ------ | ----- |
| Two Pointers      | O(n)   | O(1)  |
| Build and Compare | O(n)\* | O(n)  |

Here `n = s.length`. The two-pointer approach compares at most `n` characters in total, because it stops as soon as `pos` reaches `s.length` or a mismatch occurs.

\* String concatenation can cost more in some languages because strings are immutable, but with `s.length <= 1000` this is negligible.

---

## Edge Cases

| `s`       | `words`         | Output  | Reason                                                |
| --------- | --------------- | ------- | ----------------------------------------------------- |
| `"a"`     | `["aa", "aaa"]` | `false` | `"aa"` overshoots; `s` doesn't end on a word boundary |
| `"ab"`    | `["a"]`         | `false` | Words run out before `s` is fully built               |
| `"abc"`   | `["abc"]`       | `true`  | `k = 1` is valid                                      |
| `"ccccc"` | `["c", "cc"]`   | `false` | `"c" + "cc"` = `"ccc"`, not enough                    |
| `"ab"`    | `["b", "a"]`    | `false` | Order matters; must use the **first** `k` words       |

---

## Key Takeaways

- The answer is about **whole words in order**, so check boundaries, not just a character-level prefix.
- `startsWith(word, pos)` in TypeScript and `startswith(word, pos)` in Python compare in place, without building substrings.
- Exit early: return `true` the moment `s` is covered exactly, and `false` on the first mismatch.
