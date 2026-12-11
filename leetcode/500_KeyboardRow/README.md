# 500. Keyboard Row

**Difficulty:** Easy
**Link:** [LeetCode 500](https://leetcode.com/problems/keyboard-row/)

## Problem

Given an array of strings `words`, return the words that can be typed using letters of the alphabet on only one row of an American keyboard.

The strings are case-insensitive: the lowercase and uppercase forms of a letter are in the same row.

| Row | Characters   |
| --- | ------------ |
| 1   | `qwertyuiop` |
| 2   | `asdfghjkl`  |
| 3   | `zxcvbnm`    |

### Examples

```text
Input:  words = ["Hello","Alaska","Dad","Peace"]
Output: ["Alaska","Dad"]
```

Both `"a"` and `"A"` are in row 2 because case is ignored.

```text
Input:  words = ["omk"]
Output: []
```

```text
Input:  words = ["adsdf","sfd"]
Output: ["adsdf","sfd"]
```

### Constraints

- `1 <= words.length <= 20`
- `1 <= words[i].length <= 100`
- `words[i]` consists of English letters (both lowercase and uppercase).

## Approach

1. **Build a lookup table:** fill a 26-slot array `rowOf`, where `rowOf[letter - 'a']` holds that letter's row number (0, 1 or 2).
2. **Check each word:** take the row of the first letter as the target, then compare every other letter's row against it.
3. **Ignore case cheaply:** `charCode | 32` sets bit 5, which turns an uppercase ASCII letter into its lowercase form (`'A'` 65 → 97 `'a'`). Lowercase letters are unchanged, so no `toLowerCase()` call or new string is needed.
4. **Exit early:** stop checking a word as soon as one of its letters is in a different row.

## Solution

```javascript
/**
 * @param {string[]} words
 * @return {string[]}
 */
var findWords = function (words) {
  const rows = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];

  // Map each letter (a–z) to its row: 0, 1 or 2
  const rowOf = new Array(26);
  for (let r = 0; r < rows.length; r++) {
    for (const ch of rows[r]) {
      rowOf[ch.charCodeAt(0) - 97] = r;
    }
  }

  const result = [];
  for (const word of words) {
    // | 32 turns an uppercase ASCII letter into lowercase
    const target = rowOf[(word.charCodeAt(0) | 32) - 97];
    let ok = true;
    for (let i = 1; i < word.length; i++) {
      if (rowOf[(word.charCodeAt(i) | 32) - 97] !== target) {
        ok = false;
        break;
      }
    }
    if (ok) result.push(word);
  }
  return result;
};
```

### Alternative: regex one-liner

```javascript
var findWords = function (words) {
  return words.filter((w) =>
    /^([qwertyuiop]+|[asdfghjkl]+|[zxcvbnm]+)$/i.test(w),
  );
};
```

This version is shorter and easy to read. The regex engine adds a little overhead, which makes no difference at these input sizes.

## Complexity

|       | Complexity | Notes                                                                                 |
| ----- | ---------- | ------------------------------------------------------------------------------------- |
| Time  | **O(L)**   | `L` = total number of characters in all words; each character is checked at most once |
| Space | **O(1)**   | The lookup table always has 26 entries (output array not counted)                     |
