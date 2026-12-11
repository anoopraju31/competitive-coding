# 387. First Unique Character in a String

**Difficulty:** Easy
**Topics:** Hash Table, String, Queue, Counting
**Link:** [LeetCode 387](https://leetcode.com/problems/first-unique-character-in-a-string/)

## Problem

Given a string `s`, find the first non-repeating character in it and return its index. If it does not exist, return `-1`.

### Example 1

```
Input: s = "leetcode"
Output: 0
```

**Explanation:** The character `'l'` at index 0 is the first character that does not occur at any other index.

### Example 2

```
Input: s = "loveleetcode"
Output: 2
```

### Example 3

```
Input: s = "aabb"
Output: -1
```

### Constraints

- `1 <= s.length <= 10^5`
- `s` consists of only lowercase English letters.

## Approach: Frequency Count (Two Passes)

Since `s` contains only lowercase letters, a fixed array of size 26 can serve as the frequency table.

1. **First pass:** count how many times each character appears.
2. **Second pass:** scan `s` from left to right and return the first index whose character has a count of `1`.
3. If no such character exists, return `-1`.

The second pass goes through the string in its original order, so the first match is the earliest unique character.

### Walkthrough (Example 2)

`s = "loveleetcode"`

| char  | l   | o   | v   | e   | t   | c   | d   |
| ----- | --- | --- | --- | --- | --- | --- | --- |
| count | 2   | 2   | 1   | 4   | 1   | 1   | 1   |

Scanning: `'l'` (2) → `'o'` (2) → `'v'` (1). The answer is index **2**.

## Solution (JavaScript)

```javascript
/**
 * @param {string} s
 * @return {number}
 */
var firstUniqChar = function (s) {
  const count = new Array(26).fill(0);
  const a = 97; // 'a'.charCodeAt(0)

  for (let i = 0; i < s.length; i++) {
    count[s.charCodeAt(i) - a]++;
  }

  for (let i = 0; i < s.length; i++) {
    if (count[s.charCodeAt(i) - a] === 1) return i;
  }

  return -1;
};
```

## Complexity

|           |                                               |
| --------- | --------------------------------------------- |
| **Time**  | `O(n)`: two linear passes over `s`            |
| **Space** | `O(1)`: the count array always has 26 entries |
