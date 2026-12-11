# 3983. Subsequence After One Replacement

**Difficulty:** Medium
**Topics:** Two Pointers, String
**Link:** [LeetCode 3983](https://leetcode.com/problems/subsequence-after-one-replacement/)

## Problem

You are given two strings `s` and `t` consisting of lowercase English letters.

You may choose **at most one** index in `s` and replace the character at that index with any lowercase English letter.

Return `true` if it is possible to make `s` a subsequence of `t`; otherwise, return `false`.

### Example 1

```
Input: s = "cat", t = "chat"
Output: true
```

**Explanation:**

- Replace `s[1]` from `'a'` to `'h'`. The resulting string is `"cht"`.
- `"cht"` is a subsequence of `"chat"` because we can match `'c'`, `'h'`, and `'t'` in order.

### Example 2

```
Input: s = "plane", t = "apple"
Output: false
```

**Explanation:**

- The characters `'p'`, `'l'`, and `'e'` can be matched in `t`, but the remaining characters cannot be matched while preserving the required order.
- Even after replacing any one character in `s`, it is impossible to make `s` a subsequence of `t`.

### Constraints

- `1 <= s.length, t.length <= 10^5`
- `s` and `t` consist only of lowercase English letters.

## Approach: Prefix / Suffix Greedy Matching

Try every index `i` in `s` as the replaced position. The replacement works if:

1. `s[0..i-1]` can be matched in `t`,
2. `s[i+1..n-1]` can be matched in `t` **after** that prefix, and
3. at least one character of `t` lies between the two matched parts. `s[i]` becomes that character.

Matching each side greedily gives it as much room as possible:

- **`pre[i]`**: the index in `t` just after greedily matching `s[0..i-1]` from the **left**. This is the earliest the prefix can end. It is `Infinity` if the prefix can't be matched.
- **`suf[i]`**: the latest start index in `t` from which `s[i..n-1]` can be greedily matched from the **right**. It is `-1` if the suffix can't be matched, and `suf[n] = m`.

Replacing `s[i]` is possible exactly when there is a free slot `p` in `t` with:

```
pre[i] <= p < suf[i + 1]   ⟺   pre[i] < suf[i + 1]
```

If `s` is already a subsequence of `t`, this check still passes, since `s[i]` can be "replaced" with itself. So the "zero replacements" case needs no separate handling.

If `s.length > t.length`, the answer is `false` right away.

### Walkthrough (Example 1)

`s = "cat"`, `t = "chat"`

| i   | pre[i] | suf[i] |
| --- | ------ | ------ |
| 0   | 0      | 0      |
| 1   | 1      | 2      |
| 2   | 3      | 3      |
| 3   | 4      | 4      |

At `i = 0`: `pre[0] = 0 < suf[1] = 2`, so the answer is `true`.

## Solution (JavaScript)

```javascript
/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var canBeSubsequence = function (s, t) {
  const n = s.length,
    m = t.length;
  if (n > m) return false;

  // pre[i] = index in t right after greedily matching s[0..i-1] (Infinity if impossible)
  const pre = new Array(n + 1).fill(Infinity);
  pre[0] = 0;
  for (let i = 0, j = 0; i < n; i++) {
    while (j < m && t[j] !== s[i]) j++;
    if (j === m) break;
    pre[i + 1] = ++j;
  }

  // suf[i] = latest start index in t such that s[i..n-1] is a subsequence of t[suf[i]..] (-1 if impossible)
  const suf = new Array(n + 1).fill(-1);
  suf[n] = m;
  for (let i = n - 1, j = m - 1; i >= 0; i--) {
    while (j >= 0 && t[j] !== s[i]) j--;
    if (j < 0) break;
    suf[i] = j--;
  }

  // Replace s[i]: need a free slot p in t with pre[i] <= p < suf[i+1]
  for (let i = 0; i < n; i++) {
    if (pre[i] < suf[i + 1]) return true;
  }
  return false;
};
```

## Complexity

|           |                                                                                             |
| --------- | ------------------------------------------------------------------------------------------- |
| **Time**  | `O(n + m)`: one pass for the prefix array, one pass for the suffix array, one pass to check |
| **Space** | `O(n)`: for the `pre` and `suf` arrays                                                      |
