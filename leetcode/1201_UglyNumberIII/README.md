# [1201. Ugly Number III](https://leetcode.com/problems/ugly-number-iii/)

**Difficulty:** Medium

## Problem

A positive integer is _ugly_ if it is divisible by `a`, `b`, or `c`. Given `n`, `a`, `b`, and `c`, return the `n`th ugly number.

## Examples

| `n` | `a` | `b` | `c` | Ugly numbers                   | Output |
| --- | --- | --- | --- | ------------------------------ | ------ |
| 3   | 2   | 3   | 5   | 2, 3, **4**, 5, 6, 8, 9, 10    | `4`    |
| 4   | 2   | 3   | 4   | 2, 3, 4, **6**, 8, 9, 10, 12   | `6`    |
| 5   | 2   | 11  | 13  | 2, 4, 6, 8, **10**, 11, 12, 13 | `10`   |

## Constraints

- `1 <= n, a, b, c <= 10^9`
- `1 <= a * b * c <= 10^18`
- The result is in the range `[1, 2 * 10^9]`

## Approach

### Why not brute force?

Checking numbers one by one can take up to `2 * 10^9` iterations, which is too slow.

### Binary search on the answer

Let `count(x)` be the number of ugly numbers in `[1, x]`. It never decreases as `x` grows, so the answer is the **smallest `x` with `count(x) >= n`**.

### Counting with inclusion-exclusion

`floor(x / a)` is the number of multiples of `a` up to `x`. Numbers divisible by more than one of `a`, `b`, `c` must be counted only once:

```
count(x) = x/a + x/b + x/c
         - x/lcm(a,b) - x/lcm(b,c) - x/lcm(a,c)
         + x/lcm(a,b,c)
```

All divisions are integer divisions. We use the LCM rather than the product because a number is divisible by both `a` and `b` exactly when it is divisible by `lcm(a, b)`.

### Algorithm

1. Compute the four LCMs, using `lcm(x, y) = x / gcd(x, y) * y`.
2. Set `lo = 1` and `hi = 2 * 10^9`.
3. While `lo < hi`:
   - `mid = (lo + hi) / 2`, rounded down
   - If `count(mid) >= n`, set `hi = mid`
   - Otherwise, set `lo = mid + 1`
4. Return `lo`.

### Why the result is ugly

`lo` is the first value where the count reaches `n`. The count only increases at an ugly number, so `lo` is one.

## Dry run

Input: `n = 3, a = 2, b = 3, c = 5`, so `ab = 6`, `bc = 15`, `ac = 10`, `abc = 30`.

The full search takes about 31 steps. To keep the trace short, start with `hi = 6` (the answer is at most `n * min(a, b, c)`).

| `lo` | `hi` | `mid` | `count(mid)` | Decision              |
| ---- | ---- | ----- | ------------ | --------------------- |
| 1    | 6    | 3     | 2            | `2 < 3`, so `lo = 4`  |
| 4    | 6    | 5     | 4            | `4 >= 3`, so `hi = 5` |
| 4    | 5    | 4     | 3            | `3 >= 3`, so `hi = 4` |

`lo == hi == 4`, so the answer is **4**.

## Solutions

### C++ (C++17)

```cpp
#include <numeric>
using namespace std;

class Solution {
public:
    int nthUglyNumber(int n, int a, int b, int c) {
        long long A = a, B = b, C = c;
        long long ab = lcm(A, B);
        long long bc = lcm(B, C);
        long long ac = lcm(A, C);
        long long abc = lcm(ab, C);

        long long lo = 1, hi = 2000000000;
        while (lo < hi) {
            long long mid = lo + (hi - lo) / 2;
            long long cnt = mid / A + mid / B + mid / C
                          - mid / ab - mid / bc - mid / ac
                          + mid / abc;
            if (cnt >= n) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
};
```

### Python

```python
from math import gcd

class Solution:
    def nthUglyNumber(self, n: int, a: int, b: int, c: int) -> int:
        def lcm(x, y):
            return x * y // gcd(x, y)

        ab, bc, ac = lcm(a, b), lcm(b, c), lcm(a, c)
        abc = lcm(ab, c)

        lo, hi = 1, 2 * 10**9
        while lo < hi:
            mid = (lo + hi) // 2
            cnt = (mid // a + mid // b + mid // c
                   - mid // ab - mid // bc - mid // ac
                   + mid // abc)
            if cnt >= n:
                hi = mid
            else:
                lo = mid + 1
        return lo
```

### JavaScript

```javascript
/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var nthUglyNumber = function (n, a, b, c) {
  const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
  const lcm = (x, y) => (x / gcd(x, y)) * y;

  const ab = lcm(a, b);
  const bc = lcm(b, c);
  const ac = lcm(a, c);
  const abc = lcm(ab, c);

  const count = (x) =>
    Math.floor(x / a) +
    Math.floor(x / b) +
    Math.floor(x / c) -
    Math.floor(x / ab) -
    Math.floor(x / bc) -
    Math.floor(x / ac) +
    Math.floor(x / abc);

  let lo = 1;
  let hi = 2e9;

  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (count(mid) >= n) hi = mid;
    else lo = mid + 1;
  }

  return lo;
};
```

> **JavaScript notes:** avoid `(lo + hi) >> 1`, since the sum can overflow 32-bit integers. `BigInt` isn't needed: an LCM large enough to lose precision is far above `2 * 10^9`, so its quotient is still 0.

## Complexity

|       | Cost                     | Reason                                                                     |
| ----- | ------------------------ | -------------------------------------------------------------------------- |
| Time  | `O(log M + log V)`       | `M = 2 * 10^9` for the binary search; `V` is the largest input to the GCDs |
| Space | `O(1)` in C++ and Python | The recursive JavaScript GCD uses `O(log V)` stack                         |

## Key takeaways

- If a count is monotonic, you can binary search for the `n`th value.
- Inclusion-exclusion counts a union of multiples without duplicates.
- Overlaps use the LCM, not the product.
