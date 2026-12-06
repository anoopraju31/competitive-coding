# [3174. Clear Digits](https://leetcode.com/problems/clear-digits/)

**Difficulty:** Easy
**Topics:** String, Stack, Simulation

## Problem

You are given a string `s`.

Your task is to remove all digits by doing this operation repeatedly:

- Delete the **first** digit and the **closest non-digit** character to its **left**.

Return the resulting string after removing all digits.

**Note** that the operation cannot be performed on a digit that does not have any non-digit character to its left.

### Example 1

```
Input:  s = "abc"
Output: "abc"
Explanation: There is no digit in the string.
```

### Example 2

```
Input:  s = "cb34"
Output: ""
Explanation:
First, we apply the operation on s[2], and s becomes "c4".
Then we apply the operation on s[1], and s becomes "".
```

### Constraints

- `1 <= s.length <= 100`
- `s` consists only of lowercase English letters and digits.
- The input is generated such that it is possible to delete all digits.

## Approach: Stack

Scan the string from left to right and keep the surviving letters on a stack.

- **Letter:** push it onto the stack.
- **Digit:** pop the top of the stack. The top is the closest letter to the left that hasn't been deleted yet, which is exactly the one the operation removes. The digit itself is never added.

Processing digits from left to right matches "delete the first digit" each time. The input guarantees a letter is always available, so the stack is never empty when a digit appears.

What's left on the stack, read from bottom to top, is the answer.

### Walkthrough (`s = "cb34"`)

| Char | Action | Stack    |
| ---- | ------ | -------- |
| `c`  | push   | `[c]`    |
| `b`  | push   | `[c, b]` |
| `3`  | pop    | `[c]`    |
| `4`  | pop    | `[]`     |

Result: `""`

### Complexity

- **Time:** O(n). Each character is pushed or popped at most once.
- **Space:** O(n) for the stack.

## Solutions

### TypeScript

```typescript
function clearDigits(s: string): string {
  const stack: string[] = [];
  for (const ch of s) {
    if (ch >= "0" && ch <= "9") stack.pop();
    else stack.push(ch);
  }
  return stack.join("");
}
```

### JavaScript

```javascript
/**
 * @param {string} s
 * @return {string}
 */
var clearDigits = function (s) {
  const stack = [];
  for (const ch of s) {
    if (ch >= "0" && ch <= "9") stack.pop();
    else stack.push(ch);
  }
  return stack.join("");
};
```

### Python

```python
class Solution:
    def clearDigits(self, s: str) -> str:
        stack = []
        for ch in s:
            if ch.isdigit():
                stack.pop()
            else:
                stack.append(ch)
        return "".join(stack)
```

### Java

```java
class Solution {
    public String clearDigits(String s) {
        StringBuilder sb = new StringBuilder();
        for (char ch : s.toCharArray()) {
            if (Character.isDigit(ch)) sb.deleteCharAt(sb.length() - 1);
            else sb.append(ch);
        }
        return sb.toString();
    }
}
```

> In Java, a `StringBuilder` works as the stack: `append` pushes and `deleteCharAt(length - 1)` pops.
