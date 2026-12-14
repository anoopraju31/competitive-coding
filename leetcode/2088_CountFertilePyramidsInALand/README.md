# 2088. Count Fertile Pyramids in a Land

![Difficulty](https://img.shields.io/badge/Difficulty-Hard-red)
![Topics](https://img.shields.io/badge/Topics-Array%20%7C%20Dynamic%20Programming%20%7C%20Matrix-blue)

**LeetCode:** [Count Fertile Pyramids in a Land](https://leetcode.com/problems/count-fertile-pyramids-in-a-land/)

---

## Problem

A farmer has a rectangular grid of land with `m` rows and `n` columns. Each cell is either **fertile** (`1`) or **barren** (`0`). All cells outside the grid are considered barren.

### Pyramidal plot

1. The set has **more than one** cell, and every cell is fertile.
2. The **apex** is the topmost cell. If the apex is `(r, c)` and the height is `h`, the plot is every cell `(i, j)` where:
   - `r <= i <= r + h - 1`
   - `c - (i - r) <= j <= c + (i - r)`

### Inverse pyramidal plot

1. The set has **more than one** cell, and every cell is fertile.
2. The **apex** is the bottommost cell. If the apex is `(r, c)` and the height is `h`, the plot is every cell `(i, j)` where:
   - `r - h + 1 <= i <= r`
   - `c - (r - i) <= j <= c + (r - i)`

Given a 0-indexed `m x n` binary matrix `grid`, return the **total number of pyramidal and inverse pyramidal plots** in `grid`.

```
Pyramid (h = 3)        Inverse pyramid (h = 3)

    . . X . .              X X X X X
    . X X X .              . X X X .
    X X X X X              . . X . .
```

---

## Examples

**Example 1**

```
Input:  grid = [[0,1,1,0],[1,1,1,1]]
Output: 2
```

There are 2 pyramidal plots and no inverse pyramidal plots, so the total is 2 + 0 = 2.

**Example 2**

```
Input:  grid = [[1,1,1],[1,1,1]]
Output: 2
```

There is 1 pyramidal plot and 1 inverse pyramidal plot, so the total is 1 + 1 = 2.

**Example 3**

```
Input:  grid = [[1,1,1,1,0],[1,1,1,1,1],[1,1,1,1,1],[0,1,0,0,1]]
Output: 13
```

There are 7 pyramidal plots and 6 inverse pyramidal plots, so the total is 7 + 6 = 13.

---

## Constraints

- `m == grid.length`
- `n == grid[i].length`
- `1 <= m, n <= 1000`
- `1 <= m * n <= 10^5`
- `grid[i][j]` is either `0` or `1`

---

## Approach: Dynamic Programming

### Key observation

Let `dp[i][j]` be the **maximum height** of a pyramid whose apex is at `(i, j)`.

A pyramid of height `h` at `(i, j)` exists exactly when:

- `(i, j)` is fertile, and
- the three cells just below it, `(i+1, j-1)`, `(i+1, j)` and `(i+1, j+1)`, are each the apex of a pyramid of height at least `h - 1`.

That gives the recurrence:

```
dp[i][j] = 0                                                       if grid[i][j] == 0
dp[i][j] = 1                                                       if (i, j) is on the last row or left/right edge
dp[i][j] = 1 + min(dp[i+1][j-1], dp[i+1][j], dp[i+1][j+1])         otherwise
```

If the largest pyramid at `(i, j)` has height `H`, then every height `2, 3, ..., H` is also valid, so that apex adds **`H - 1`** plots to the answer (height 1 is a single cell and doesn't count).

### Inverse pyramids

An inverse pyramid is just a pyramid in the vertically flipped grid. Run the same DP from **top to bottom**, looking at the row above (`i-1`) instead of the row below.

### Algorithm

1. Sweep rows **bottom → top** to count pyramids, adding `dp[i][j] - 1` for each fertile cell.
2. Sweep rows **top → bottom** to count inverse pyramids the same way.
3. Return the sum.

Each sweep only needs the previous row, so memory can be cut down to `O(n)`.

### Walkthrough (Example 2)

```
grid = 1 1 1
       1 1 1
```

Pyramids (bottom → top):

- Row 1 (last row): `dp = [1, 1, 1]`
- Row 0: edges get 1; the middle gets `1 + min(1, 1, 1) = 2`, so `dp = [1, 2, 1]`. This adds `2 - 1 = 1`.

Inverse pyramids (top → bottom): by symmetry this also adds 1.

**Total = 2** ✅

---

## Solution

### Python

```python
from typing import List

class Solution:
    def countPyramids(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])

        def count(rows) -> int:
            total = 0
            prev = None  # dp values of the previously processed row
            for i in rows:
                cur = [0] * n
                for j in range(n):
                    if grid[i][j] == 0:
                        continue
                    if prev is None or j == 0 or j == n - 1:
                        cur[j] = 1
                    else:
                        cur[j] = 1 + min(prev[j - 1], prev[j], prev[j + 1])
                        total += cur[j] - 1
                prev = cur
            return total

        pyramids = count(range(m - 1, -1, -1))  # apex on top, grows downward
        inverse = count(range(m))               # apex on bottom, grows upward
        return pyramids + inverse
```

### C++

```cpp
class Solution {
public:
    int countPyramids(vector<vector<int>>& grid) {
        int m = grid.size(), n = grid[0].size();

        auto count = [&](bool topDown) {
            int total = 0;
            vector<int> prev(n, 0), cur(n, 0);
            for (int k = 0; k < m; ++k) {
                int i = topDown ? k : m - 1 - k;
                for (int j = 0; j < n; ++j) {
                    if (grid[i][j] == 0) { cur[j] = 0; continue; }
                    if (k == 0 || j == 0 || j == n - 1) {
                        cur[j] = 1;
                    } else {
                        cur[j] = 1 + min({prev[j - 1], prev[j], prev[j + 1]});
                        total += cur[j] - 1;
                    }
                }
                swap(prev, cur);
            }
            return total;
        };

        return count(false) + count(true);  // pyramids + inverse pyramids
    }
};
```

### Java

```java
class Solution {
    public int countPyramids(int[][] grid) {
        return count(grid, false) + count(grid, true);
    }

    private int count(int[][] grid, boolean topDown) {
        int m = grid.length, n = grid[0].length, total = 0;
        int[] prev = new int[n], cur = new int[n];
        for (int k = 0; k < m; k++) {
            int i = topDown ? k : m - 1 - k;
            for (int j = 0; j < n; j++) {
                if (grid[i][j] == 0) { cur[j] = 0; continue; }
                if (k == 0 || j == 0 || j == n - 1) {
                    cur[j] = 1;
                } else {
                    cur[j] = 1 + Math.min(prev[j - 1], Math.min(prev[j], prev[j + 1]));
                    total += cur[j] - 1;
                }
            }
            int[] tmp = prev; prev = cur; cur = tmp;
        }
        return total;
    }
}
```

---

## Complexity

|           | Complexity                                                   |
| --------- | ------------------------------------------------------------ |
| **Time**  | `O(m · n)`: each cell is visited once per sweep (two sweeps) |
| **Space** | `O(n)`: only two rows of DP values are kept                  |

---

## Notes and pitfalls

- **Height 1 doesn't count.** A single cell is not a plot, so each apex adds `dp - 1`, not `dp`.
- **Edge columns can never be an apex** for a pyramid taller than 1, because the cells beside them are outside the grid (barren).
- **Brute force** (try every apex and height, then check every cell) is `O(m · n · min(m, n)²)` or worse, which is too slow for `m · n = 10^5`.
- The count fits in a 32-bit int: there are at most about `10^5` cells, and each apex contributes at most `min(m, n/2)` plots.
