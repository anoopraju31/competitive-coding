# 1844. Replace All Digits with Characters

![Difficulty](https://img.shields.io/badge/Difficulty-Easy-brightgreen)
![Topics](https://img.shields.io/badge/Topics-String-blue)

🔗 **Problem link:** [LeetCode 1844 – Replace All Digits with Characters](https://leetcode.com/problems/replace-all-digits-with-characters/)

---

## 📝 Problem Statement

You are given a **0-indexed** string `s` that has lowercase English letters in its **even** indices and digits in its **odd** indices.

You must implement an operation `shift(c, x)`, where `c` is a character and `x` is a digit, that returns the `x`th character after `c`.

- For example, `shift('a', 5) = 'f'` and `shift('x', 0) = 'x'`.

For every odd index `i`, replace the digit `s[i]` with the result of `shift(s[i-1], s[i])`.

Return `s` after replacing all digits. It is guaranteed that `shift(s[i-1], s[i])` will never exceed `'z'`.

> **Note:** `shift(c, x)` is not a preloaded function. You implement it as part of the solution.

---

## 💡 Examples

### Example 1

```
Input:  s = "a1c1e1"
Output: "abcdef"
```

**Explanation:**

- `s[1] -> shift('a', 1) = 'b'`
- `s[3] -> shift('c', 1) = 'd'`
- `s[5] -> shift('e', 1) = 'f'`

### Example 2

```
Input:  s = "a1b2c3d4e"
Output: "abbdcfdhe"
```

**Explanation:**

- `s[1] -> shift('a', 1) = 'b'`
- `s[3] -> shift('b', 2) = 'd'`
- `s[5] -> shift('c', 3) = 'f'`
- `s[7] -> shift('d', 4) = 'h'`

---

## 📌 Constraints

- `1 <= s.length <= 100`
- `s` consists only of lowercase English letters and digits.
- `shift(s[i-1], s[i]) <= 'z'` for all odd indices `i`.

---

## 🧠 Approach

Characters are stored as numeric codes, so shifting a letter forward by `x` positions is just adding `x` to its code:

```
shift(c, x) = c + (x - '0')
```

`x - '0'` converts the digit character (for example `'3'`) to its integer value (`3`).

### Steps

1. Convert the string to a mutable character array (strings are immutable in many languages).
2. Loop over every **odd** index `i = 1, 3, 5, ...`.
3. Set `s[i] = s[i-1] + (s[i] - '0')`.
4. Return the array as a string.

No wrap-around is needed, because the problem guarantees the result never goes past `'z'`.

### Dry run (`s = "a1b2c3d4e"`)

| i   | s[i-1] | s[i] | shift result | String after step |
| --- | ------ | ---- | ------------ | ----------------- |
| 1   | `a`    | `1`  | `b`          | `abb2c3d4e`       |
| 3   | `b`    | `2`  | `d`          | `abbdc3d4e`       |
| 5   | `c`    | `3`  | `f`          | `abbdcfd4e`       |
| 7   | `d`    | `4`  | `h`          | `abbdcfdhe`       |

Final answer: **`"abbdcfdhe"`**

---

## 💻 Solutions

### C++

```cpp
class Solution {
public:
    string replaceDigits(string s) {
        for (int i = 1; i < s.size(); i += 2) {
            s[i] = s[i - 1] + (s[i] - '0');
        }
        return s;
    }
};
```

### Java

```java
class Solution {
    public String replaceDigits(String s) {
        char[] arr = s.toCharArray();
        for (int i = 1; i < arr.length; i += 2) {
            arr[i] = (char) (arr[i - 1] + (arr[i] - '0'));
        }
        return new String(arr);
    }
}
```

### Python

```python
class Solution:
    def replaceDigits(self, s: str) -> str:
        chars = list(s)
        for i in range(1, len(chars), 2):
            chars[i] = chr(ord(chars[i - 1]) + int(chars[i]))
        return "".join(chars)
```

### JavaScript

```javascript
/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function (s) {
  const arr = s.split("");
  for (let i = 1; i < arr.length; i += 2) {
    arr[i] = String.fromCharCode(arr[i - 1].charCodeAt(0) + Number(arr[i]));
  }
  return arr.join("");
};
```

---

## ⏱️ Complexity Analysis

| Metric    | Complexity                                               | Reason                                                                   |
| --------- | -------------------------------------------------------- | ------------------------------------------------------------------------ |
| **Time**  | `O(n)`                                                   | Each odd index is visited once.                                          |
| **Space** | `O(1)` extra in C++ (in-place); `O(n)` in Java/Python/JS | Those languages need a mutable copy because their strings are immutable. |

---

## 🔑 Key Takeaways

- Character arithmetic (`c + k`) is the simplest way to move through the alphabet.
- Subtract `'0'` from a digit character to get its integer value.
- Stepping the loop by 2 (`i += 2`) visits only the odd indices, so no parity check is needed.
- Read the guarantees in the problem: here, "never exceeds `'z'`" means no modulo or wrap-around logic is needed.
