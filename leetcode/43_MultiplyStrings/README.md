# [43. Multiply Strings](https://leetcode.com/problems/multiply-strings/)

**Difficulty:** Medium
**Topics:** Math, String, Simulation

## Problem

Given two non-negative integers `num1` and `num2` represented as strings, return the product of `num1` and `num2`, also represented as a string.

**Note:** You must not use any built-in BigInteger library or convert the inputs to integer directly.

### Example 1

```
Input:  num1 = "2", num2 = "3"
Output: "6"
```

### Example 2

```
Input:  num1 = "123", num2 = "456"
Output: "56088"
```

### Constraints

- `1 <= num1.length, num2.length <= 200`
- `num1` and `num2` consist of digits only.
- Both `num1` and `num2` do not contain any leading zero, except the number `0` itself.

## Approach: Grade-School Multiplication with a Position Array

Multiply digit by digit, as on paper, and add each partial product straight into the right place.

The product of an `m`-digit number and an `n`-digit number has **at most `m + n` digits**, so allocate `pos = new int[m + n]`, filled with zeros.

**Key insight:** for digits `num1[i]` and `num2[j]` (indices counted from the left), their product lands in:

- `pos[i + j + 1]`, the ones digit
- `pos[i + j]`, the carry

### Algorithm

1. If either input is `"0"`, return `"0"`.
2. Loop `i` from `m - 1` down to `0`, and `j` from `n - 1` down to `0`:
   - `sum = digit(num1[i]) * digit(num2[j]) + pos[i + j + 1]`
   - `pos[i + j + 1] = sum % 10`
   - `pos[i + j] += sum / 10`
3. Skip leading zeros in `pos` and join the remaining digits.

`pos[i + j]` may briefly hold a value of 10 or more. It is normalized later, when it becomes the `i + j + 1` slot of a later step. Index 0 is only ever written as a carry and never goes above 9.

### Walkthrough (`num1 = "12"`, `num2 = "34"`)

`m + n = 4`, so `pos = [0, 0, 0, 0]`.

| i (digit) | j (digit) | product | sum | pos after      |
| --------- | --------- | ------- | --- | -------------- |
| 1 (`2`)   | 1 (`4`)   | 8       | 8   | `[0, 0, 0, 8]` |
| 1 (`2`)   | 0 (`3`)   | 6       | 6   | `[0, 0, 6, 8]` |
| 0 (`1`)   | 1 (`4`)   | 4       | 10  | `[0, 1, 0, 8]` |
| 0 (`1`)   | 0 (`3`)   | 3       | 4   | `[0, 4, 0, 8]` |

Skip the leading zero → **`"408"`** (12 × 34 = 408 ✓)

### Complexity

- **Time:** O(m · n). Every pair of digits is multiplied once.
- **Space:** O(m + n) for the position array.

## Solutions

### TypeScript

```typescript
function multiply(num1: string, num2: string): string {
  if (num1 === "0" || num2 === "0") return "0";
  const m = num1.length,
    n = num2.length;
  const pos: number[] = new Array(m + n).fill(0);

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      const mul = (num1.charCodeAt(i) - 48) * (num2.charCodeAt(j) - 48);
      const sum = mul + pos[i + j + 1];
      pos[i + j + 1] = sum % 10;
      pos[i + j] += Math.floor(sum / 10);
    }
  }

  let k = 0;
  while (k < pos.length - 1 && pos[k] === 0) k++;
  return pos.slice(k).join("");
}
```

### JavaScript

```javascript
/**
 * @param {string} num1
 * @param {string} num2
 * @return {string}
 */
var multiply = function (num1, num2) {
  if (num1 === "0" || num2 === "0") return "0";
  const m = num1.length,
    n = num2.length;
  const pos = new Array(m + n).fill(0);

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      const sum =
        (num1.charCodeAt(i) - 48) * (num2.charCodeAt(j) - 48) + pos[i + j + 1];
      pos[i + j + 1] = sum % 10;
      pos[i + j] += Math.floor(sum / 10);
    }
  }

  let k = 0;
  while (k < pos.length - 1 && pos[k] === 0) k++;
  return pos.slice(k).join("");
};
```

### Python

```python
class Solution:
    def multiply(self, num1: str, num2: str) -> str:
        if num1 == "0" or num2 == "0":
            return "0"
        m, n = len(num1), len(num2)
        pos = [0] * (m + n)

        for i in range(m - 1, -1, -1):
            for j in range(n - 1, -1, -1):
                s = (ord(num1[i]) - 48) * (ord(num2[j]) - 48) + pos[i + j + 1]
                pos[i + j + 1] = s % 10
                pos[i + j] += s // 10

        return "".join(map(str, pos)).lstrip("0")
```

### Java

```java
class Solution {
    public String multiply(String num1, String num2) {
        if (num1.equals("0") || num2.equals("0")) return "0";
        int m = num1.length(), n = num2.length();
        int[] pos = new int[m + n];

        for (int i = m - 1; i >= 0; i--) {
            for (int j = n - 1; j >= 0; j--) {
                int sum = (num1.charAt(i) - '0') * (num2.charAt(j) - '0') + pos[i + j + 1];
                pos[i + j + 1] = sum % 10;
                pos[i + j] += sum / 10;
            }
        }

        StringBuilder sb = new StringBuilder();
        for (int d : pos) {
            if (sb.length() == 0 && d == 0) continue;
            sb.append(d);
        }
        return sb.toString();
    }
}
```

> All solutions convert one character at a time using char codes (`c - '0'`), so the inputs are never converted to integers directly, as the problem requires.
