# 1202. Smallest String With Swaps

[LeetCode Problem](https://leetcode.com/problems/smallest-string-with-swaps/) | **Difficulty:** Medium

**Topics:** Hash Table, String, Depth-First Search, Breadth-First Search, Union Find, Sorting

## Problem

You are given a string `s`, and an array of pairs of indices in the string `pairs` where `pairs[i] = [a, b]` indicates 2 indices (0-indexed) of the string.

You can swap the characters at any pair of indices in the given `pairs` any number of times.

Return the lexicographically smallest string that `s` can be changed to after using the swaps.

### Example 1

```
Input: s = "dcab", pairs = [[0,3],[1,2]]
Output: "bacd"
Explanation:
Swap s[0] and s[3], s = "bcad"
Swap s[1] and s[2], s = "bacd"
```

### Example 2

```
Input: s = "dcab", pairs = [[0,3],[1,2],[0,2]]
Output: "abcd"
Explanation:
Swap s[0] and s[3], s = "bcad"
Swap s[0] and s[2], s = "acbd"
Swap s[1] and s[2], s = "abcd"
```

### Example 3

```
Input: s = "cba", pairs = [[0,1],[1,2]]
Output: "abc"
Explanation:
Swap s[0] and s[1], s = "bca"
Swap s[1] and s[2], s = "bac"
Swap s[0] and s[1], s = "abc"
```

### Constraints

- `1 <= s.length <= 10^5`
- `0 <= pairs.length <= 10^5`
- `0 <= pairs[i][0], pairs[i][1] < s.length`
- `s` only contains lower case English letters.

## Approach

### Key insight

Swaps can be used any number of times, so indices linked through a chain of pairs can be rearranged into **any permutation**. Treat each index as a graph node and each pair as an edge. Every connected component can then be sorted independently.

### Algorithm

1. Use **Union-Find** (with path compression) to union the two indices of every pair.
2. Group all indices by their root, so each group is one connected component. Indices are added in ascending order, so each group is already sorted.
3. For each group, sort its characters and write them back to the group's indices from left to right.
4. Join the result array into a string.

### Walkthrough

`s = "dcab"`, `pairs = [[0,3],[1,2]]`

```
(0:d) ──── (3:b)        (1:c) ──── (2:a)
 Component A             Component B

A: chars [d, b] -> sorted [b, d] -> indices [0, 3]
B: chars [c, a] -> sorted [a, c] -> indices [1, 2]

Result by index: b a c d  ->  "bacd"
```

## Solution (TypeScript)

```typescript
function smallestStringWithSwaps(s: string, pairs: number[][]): string {
  const n = s.length;
  const parent: number[] = Array.from({ length: n }, (_, i) => i);

  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path compression
      x = parent[x];
    }
    return x;
  };

  const union = (a: number, b: number): void => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent[ra] = rb;
  };

  for (const [a, b] of pairs) union(a, b);

  const groups = new Map<number, number[]>();
  for (let i = 0; i < n; i++) {
    const root = find(i);
    if (!groups.has(root)) groups.set(root, []);
    groups.get(root)!.push(i);
  }

  const res: string[] = new Array(n);
  for (const indices of groups.values()) {
    const chars = indices.map((i) => s[i]).sort();
    for (let k = 0; k < indices.length; k++) {
      res[indices[k]] = chars[k];
    }
  }

  return res.join("");
}
```

## Complexity

|       | Complexity          | Notes                                                                                          |
| ----- | ------------------- | ---------------------------------------------------------------------------------------------- |
| Time  | O(n log n + m·α(n)) | `m` = number of pairs; sorting characters dominates, Union-Find is near-constant per operation |
| Space | O(n)                | Parent array, groups, and result array                                                         |

## Alternative

The components can also be found with DFS/BFS over an adjacency list built from `pairs`. The rest of the algorithm (collect characters, sort, write back) stays the same.
