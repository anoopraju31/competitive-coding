# 36. Valid Sudoku

![Difficulty](https://img.shields.io/badge/Difficulty-Medium-orange)
![Language](https://img.shields.io/badge/Language-TypeScript-blue)

[LeetCode Problem Link](https://leetcode.com/problems/valid-sudoku/)

## Problem

Determine if a `9 x 9` Sudoku board is valid. Only the filled cells need to be validated according to the following rules:

1. Each row must contain the digits `1-9` without repetition.
2. Each column must contain the digits `1-9` without repetition.
3. Each of the nine `3 x 3` sub-boxes of the grid must contain the digits `1-9` without repetition.

**Note:**

- A Sudoku board (partially filled) could be valid but is not necessarily solvable.
- Only the filled cells need to be validated according to the mentioned rules.

## Examples

### Example 1

```
Input: board =
[["5","3",".",".","7",".",".",".","."]
,["6",".",".","1","9","5",".",".","."]
,[".","9","8",".",".",".",".","6","."]
,["8",".",".",".","6",".",".",".","3"]
,["4",".",".","8",".","3",".",".","1"]
,["7",".",".",".","2",".",".",".","6"]
,[".","6",".",".",".",".","2","8","."]
,[".",".",".","4","1","9",".",".","5"]
,[".",".",".",".","8",".",".","7","9"]]
Output: true
```

### Example 2

```
Input: board =
[["8","3",".",".","7",".",".",".","."]
,["6",".",".","1","9","5",".",".","."]
,[".","9","8",".",".",".",".","6","."]
,["8",".",".",".","6",".",".",".","3"]
,["4",".",".","8",".","3",".",".","1"]
,["7",".",".",".","2",".",".",".","6"]
,[".","6",".",".",".",".","2","8","."]
,[".",".",".","4","1","9",".",".","5"]
,[".",".",".",".","8",".",".","7","9"]]
Output: false
```

**Explanation:** Same as Example 1, except with the `5` in the top left corner being modified to `8`. Since there are two `8`'s in the top left 3x3 sub-box, it is invalid.

## Constraints

- `board.length == 9`
- `board[i].length == 9`
- `board[i][j]` is a digit `1-9` or `'.'`.

---

## Approach

Visit each cell once and check its digit against three records: what has already been seen in its **row**, its **column** and its **3×3 box**. If the digit is already in any of them, the board is invalid. Otherwise, add it to all three.

### Box index

Cell `(r, c)` belongs to box:

```
b = Math.floor(r / 3) * 3 + Math.floor(c / 3)
```

That numbers the boxes like this:

```
0 | 1 | 2
---------
3 | 4 | 5
---------
6 | 7 | 8
```

---

## Solution 1: Hash Sets

Each row, column and box gets a `Set` of the digits seen so far.

```typescript
function isValidSudoku(board: string[][]): boolean {
  const rows = Array.from({ length: 9 }, () => new Set<string>());
  const cols = Array.from({ length: 9 }, () => new Set<string>());
  const boxes = Array.from({ length: 9 }, () => new Set<string>());

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const v = board[r][c];
      if (v === ".") continue;

      const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
      if (rows[r].has(v) || cols[c].has(v) || boxes[b].has(v)) return false;

      rows[r].add(v);
      cols[c].add(v);
      boxes[b].add(v);
    }
  }
  return true;
}
```

> ⚠️ Use `Array.from` with a factory. `new Array(9).fill(new Set())` would make all nine slots point to the **same** Set.

---

## Solution 2: Bitmasks (Optimised)

Each row, column and box is stored as a single number. Each of its low 9 bits marks whether one digit has been seen:

```
bit position:  8 7 6 5 4 3 2 1 0
digit:         9 8 7 6 5 4 3 2 1
```

```typescript
function isValidSudoku(board: string[][]): boolean {
  const rows = new Array<number>(9).fill(0);
  const cols = new Array<number>(9).fill(0);
  const boxes = new Array<number>(9).fill(0);

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const cell = board[r][c];
      if (cell === ".") continue;

      const bit = 1 << (cell.charCodeAt(0) - 49); // '1' → bit 0 ... '9' → bit 8
      const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);

      if (rows[r] & bit || cols[c] & bit || boxes[b] & bit) {
        return false; // digit already seen
      }

      rows[r] |= bit;
      cols[c] |= bit;
      boxes[b] |= bit;
    }
  }

  return true;
}
```

### How the bit operations work

| Operation                 | Meaning                                                  |
| ------------------------- | -------------------------------------------------------- |
| `cell.charCodeAt(0) - 49` | Converts `'1'..'9'` to `0..8` (char code of `'1'` is 49) |
| `1 << pos`                | Builds a mask with only that digit's bit set             |
| `mask & bit`              | Non-zero means the digit has already been seen           |
| `mask \|= bit`            | Marks the digit as seen                                  |

### Walkthrough (row `["5", "3", ".", ..., "5"]`)

| Cell  | bit         | rows[0] before | `&` result        | rows[0] after  |
| ----- | ----------- | -------------- | ----------------- | -------------- |
| `"5"` | `000010000` | `000000000`    | 0, new            | `000010000`    |
| `"3"` | `000000100` | `000010000`    | 0, new            | `000010100`    |
| `"5"` | `000010000` | `000010100`    | **16, duplicate** | return `false` |

---

## Complexity

|           | Time             | Space                 |
| --------- | ---------------- | --------------------- |
| Hash Sets | O(81) = **O(1)** | O(81) = **O(1)**      |
| Bitmasks  | O(81) = **O(1)** | 27 numbers = **O(1)** |

The board is always 9×9, so both versions run in constant time and space. The bitmask version is faster in practice because it does bitwise operations instead of hashing, and it allocates less memory.

## Key Takeaways

- Only the rules need checking, not whether the puzzle can be solved, so no backtracking is needed.
- A single pass can check rows, columns and boxes together.
- Bitmasks are a compact way to store a small, fixed set of values such as the digits 1–9.
