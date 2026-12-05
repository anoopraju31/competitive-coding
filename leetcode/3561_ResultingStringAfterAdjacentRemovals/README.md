# [3561. Resulting String After Adjacent Removals](https://leetcode.com/problems/resulting-string-after-adjacent-removals/)

**Difficulty:** Medium
**Topics:** String, Stack, Simulation

---

## Problem

You are given a string `s` consisting of lowercase English letters.

You must repeatedly perform the following operation while the string `s` has at least two consecutive characters:

- Remove the **leftmost** pair of adjacent characters in the string that are **consecutive** in the alphabet, in either order (e.g., `'a'` and `'b'`, or `'b'` and `'a'`).
- Shift the remaining characters to the left to fill the gap.

Return the resulting string after no more operations can be performed.

> **Note:** Consider the alphabet as circular, thus `'a'` and `'z'` are consecutive.

### Example 1

```
Input:  s = "abc"
Output: "c"
```

**Explanation:**

- Remove `"ab"` from the string, leaving `"c"` as the remaining string.
- No further operations are possible. Thus, the resulting string after all possible removals is `"c"`.

### Example 2

```
Input:  s = "adcb"
Output: ""
```

**Explanation:**

- Remove `"dc"` from the string, leaving `"ab"` as the remaining string.
- Remove `"ab"` from the string, leaving `""` as the remaining string.
- No further operations are possible. Thus, the resulting string after all possible removals is `""`.

### Example 3

```
Input:  s = "zadb"
Output: "db"
```

**Explanation:**

- Remove `"za"` from the string, leaving `"db"` as the remaining string.
- No further operations are possible. Thus, the resulting string after all possible removals is `"db"`.

### Constraints

- `1 <= s.length <= 10^5`
- `s` consists only of lowercase English letters.

---

## Intuition

Each removal deletes a pair. The two characters on either side of the gap then become neighbours, and they might form a new removable pair. This "remove and re-check the new neighbours" pattern is the same one that appears in bracket matching, and a **stack** handles it in a single pass.

Two letters `x` and `y` are consecutive (with wrap-around) exactly when:

```
|x - y| == 1   or   |x - y| == 25
```

The `25` case covers the pair `'a'` and `'z'`.

## Approach

1. Create an empty stack.
2. For each character `ch` in `s`:
   - If the stack is not empty and `ch` is consecutive with the top of the stack, **pop** the top. The pair is removed.
   - Otherwise, **push** `ch`.
3. Join the characters left in the stack. That is the answer.

### Why this matches "leftmost pair first"

At every step, the stack holds a prefix of the string that has no removable pairs left. The first new pair that can form must therefore involve the newest character and the top of the stack, which makes it the leftmost removable pair. When that pair is popped, the character underneath becomes adjacent to the next incoming character. This is exactly what happens when the characters shift left in the real string.

### Dry Run: `s = "adcb"`

| Char | Stack top | Diff | Action | Stack after |
| ---- | --------- | ---- | ------ | ----------- |
| `a`  | —         | —    | push   | `[a]`       |
| `d`  | `a`       | 3    | push   | `[a, d]`    |
| `c`  | `d`       | 1    | pop    | `[a]`       |
| `b`  | `a`       | 1    | pop    | `[]`        |

Result: `""`

---

## Complexity

- **Time:** `O(n)`. Each character is pushed and popped at most once.
- **Space:** `O(n)`, for the stack.

---

## Solution

### JavaScript

```javascript
/**
 * @param {string} s
 * @return {string}
 */
var resultingString = function (s) {
  const st = [];
  for (const ch of s) {
    if (st.length) {
      const d = Math.abs(st[st.length - 1].charCodeAt(0) - ch.charCodeAt(0));
      if (d === 1 || d === 25) {
        st.pop();
        continue;
      }
    }
    st.push(ch);
  }
  return st.join("");
};
```

### Python

```python
class Solution:
    def resultingString(self, s: str) -> str:
        st = []
        for ch in s:
            if st:
                d = abs(ord(st[-1]) - ord(ch))
                if d == 1 or d == 25:
                    st.pop()
                    continue
            st.append(ch)
        return "".join(st)
```

### C++

```cpp
class Solution {
public:
    string resultingString(string s) {
        string st;
        for (char c : s) {
            if (!st.empty()) {
                int d = abs(st.back() - c);
                if (d == 1 || d == 25) {
                    st.pop_back();
                    continue;
                }
            }
            st.push_back(c);
        }
        return st;
    }
};
```

### Java

```java
class Solution {
    public String resultingString(String s) {
        StringBuilder st = new StringBuilder();
        for (char c : s.toCharArray()) {
            int n = st.length();
            if (n > 0) {
                int d = Math.abs(st.charAt(n - 1) - c);
                if (d == 1 || d == 25) {
                    st.deleteCharAt(n - 1);
                    continue;
                }
            }
            st.append(c);
        }
        return st.toString();
    }
}
```
