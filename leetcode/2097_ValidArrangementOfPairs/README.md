# 2097. Valid Arrangement of Pairs

**Difficulty:** Hard
**Topics:** Graph, Eulerian Circuit, Depth-First Search
**Link:** [LeetCode 2097](https://leetcode.com/problems/valid-arrangement-of-pairs/)

---

## Problem

You get a 0-indexed 2D integer array `pairs`, where `pairs[i] = [start_i, end_i]`. An arrangement of `pairs` is **valid** if, for every index `i` with `1 <= i < pairs.length`:

```
end_{i-1} == start_i
```

Return **any** valid arrangement of `pairs`.

> The inputs are generated so that a valid arrangement always exists.

### Examples

**Example 1**

```
Input:  pairs = [[5,1],[4,5],[11,9],[9,4]]
Output: [[11,9],[9,4],[4,5],[5,1]]
```

`9 == 9`, `4 == 4`, `5 == 5`: each pair's end matches the next pair's start.

**Example 2**

```
Input:  pairs = [[1,3],[3,2],[2,1]]
Output: [[1,3],[3,2],[2,1]]
```

`[[2,1],[1,3],[3,2]]` and `[[3,2],[2,1],[1,3]]` are also valid, because the pairs form a cycle.

**Example 3**

```
Input:  pairs = [[1,2],[1,3],[2,1]]
Output: [[1,2],[2,1],[1,3]]
```

### Constraints

- `1 <= pairs.length <= 10^5`
- `pairs[i].length == 2`
- `0 <= start_i, end_i <= 10^9`
- `start_i != end_i`
- No two pairs are exactly the same.
- A valid arrangement of `pairs` exists.

---

## Key Insight

Treat every pair `[u, v]` as a **directed edge** `u → v`.

A valid arrangement is a chain of edges where each edge begins where the previous one ended, and every edge is used exactly once. That is the definition of an **Eulerian path**.

So the problem becomes: **find an Eulerian path in a directed graph.**

---

## Background: Eulerian Paths

An Eulerian path visits every **edge** exactly once. Nodes may be revisited.

For a connected directed graph, compute `out − in` for every node:

| Degree pattern                                  | Result                                                              |
| ----------------------------------------------- | ------------------------------------------------------------------- |
| Every node has `out − in = 0`                   | **Eulerian circuit.** Start anywhere.                               |
| One node has `+1`, one has `−1`, all others `0` | **Eulerian path.** Start at the `+1` node and end at the `−1` node. |
| Anything else                                   | No Eulerian path.                                                   |

The problem guarantees that a path exists, so you only need to find the right starting node.

> Don't confuse this with a _Hamiltonian_ path, which visits every **node** exactly once. That problem is NP-hard. The Eulerian version is solvable in linear time.

---

## Approach: Hierholzer's Algorithm

### Why a greedy walk isn't enough

Take the edges `A→B, B→C, C→A, A→D`. The path must start at A. If a greedy walk takes `A→D` first, it gets stuck at D and leaves the cycle `A→B→C→A` unused.

Hierholzer's algorithm handles this by letting the walk reach dead ends and then splicing the missed cycles back in.

### Steps

1. **Build the graph.** Create an adjacency list, and track `out − in` for each node.
2. **Pick the start.** Use the node with `out − in = +1` if one exists. Otherwise use any node, such as `pairs[0][0]`.
3. **Walk with a stack.**
   - If the top node still has an unused outgoing edge, consume that edge and push its target.
   - Otherwise the node is finished. Pop it and append it to `path`.
4. **Reverse `path`.** Nodes are added in finishing order, so the reversed list is the Eulerian path.
5. **Convert to pairs.** Each pair of consecutive nodes `(path[i], path[i+1])` is one output pair.

### Why it works

A node that gets stuck must sit at the end of whatever part of the walk is still left, so appending it to `path` at that moment and reversing at the end puts it in the right place. When the walk backtracks to a node that still has unused edges, it explores a new cycle from there, and that cycle lands in the correct position in the final path.

### Walkthrough (Example 1)

Edges: `5→1, 4→5, 11→9, 9→4`

| Node    | out − in   |
| ------- | ---------- |
| 11      | +1 ← start |
| 1       | −1 ← end   |
| 5, 4, 9 | 0          |

```
stack [11] → [11,9] → [11,9,4] → [11,9,4,5] → [11,9,4,5,1]
1 is stuck → path [1]
then 5, 4, 9, 11 pop  → path [1,5,4,9,11]
reverse               → [11,9,4,5,1]
pairs                 → [[11,9],[9,4],[4,5],[5,1]] ✅
```

---

## Solution (TypeScript)

```ts
function validArrangement(pairs: number[][]): number[][] {
  const adj = new Map<number, number[]>();
  const balance = new Map<number, number>(); // outDegree - inDegree

  for (const [u, v] of pairs) {
    if (!adj.has(u)) adj.set(u, []);
    adj.get(u)!.push(v);
    balance.set(u, (balance.get(u) ?? 0) + 1);
    balance.set(v, (balance.get(v) ?? 0) - 1);
  }

  let start = pairs[0][0];
  for (const [node, b] of balance) {
    if (b === 1) {
      start = node;
      break;
    }
  }

  const path: number[] = [];
  const stack: number[] = [start];
  while (stack.length > 0) {
    const u = stack[stack.length - 1];
    const next = adj.get(u);
    if (next && next.length > 0) {
      stack.push(next.pop()!);
    } else {
      path.push(stack.pop()!);
    }
  }
  path.reverse();

  const result: number[][] = [];
  for (let i = 0; i < path.length - 1; i++) {
    result.push([path[i], path[i + 1]]);
  }
  return result;
}
```

---

## Complexity

|           |                                                                  |
| --------- | ---------------------------------------------------------------- |
| **Time**  | `O(E)`: each edge is pushed and popped once (`E = pairs.length`) |
| **Space** | `O(E)`: adjacency list, degree map, stack and path               |

---

## Notes & Pitfalls

- **Use an iterative walk, not recursion.** With up to `10^5` edges, a recursive DFS can overflow the JavaScript call stack.
- **Use a `Map`, not an array.** Node values go up to `10^9`, so index-based arrays aren't practical.
- **Don't forget to reverse.** Hierholzer's builds the path backwards.
- **Use `pop()` to consume edges.** It removes each edge in O(1), so no edge is used twice.

---

## Related Problems

- [332. Reconstruct Itinerary](https://leetcode.com/problems/reconstruct-itinerary/): the same algorithm, plus the lexicographically smallest order
- [753. Cracking the Safe](https://leetcode.com/problems/cracking-the-safe/): an Eulerian circuit on a de Bruijn graph
