# 225. Implement Stack using Queues

**Difficulty:** Easy
**Topics:** Stack, Design, Queue
**Link:** [LeetCode 225](https://leetcode.com/problems/implement-stack-using-queues/)

---

## Problem

Implement a last-in-first-out (LIFO) stack using only two queues. The implemented stack should support all the functions of a normal stack (`push`, `top`, `pop`, and `empty`).

Implement the `MyStack` class:

- `void push(int x)` Pushes element `x` to the top of the stack.
- `int pop()` Removes the element on the top of the stack and returns it.
- `int top()` Returns the element on the top of the stack.
- `boolean empty()` Returns `true` if the stack is empty, `false` otherwise.

**Notes:**

- You must use only standard operations of a queue: `push to back`, `peek/pop from front`, `size` and `is empty`.
- Depending on your language, the queue may not be supported natively. You may simulate a queue using a list or deque as long as you use only a queue's standard operations.

### Example 1

```
Input
["MyStack", "push", "push", "top", "pop", "empty"]
[[], [1], [2], [], [], []]
Output
[null, null, null, 2, 2, false]

Explanation
MyStack myStack = new MyStack();
myStack.push(1);
myStack.push(2);
myStack.top();   // return 2
myStack.pop();   // return 2
myStack.empty(); // return False
```

### Constraints

- `1 <= x <= 9`
- At most `100` calls will be made to `push`, `pop`, `top`, and `empty`.
- All the calls to `pop` and `top` are valid.

---

## Approach: Two Queues (costly `push`)

The idea is to keep the main queue `q1` ordered so that its **front is always the top of the stack**. Then `pop` and `top` become simple front operations.

To achieve this, every `push(x)` does the following:

1. Push `x` into the empty helper queue `q2`. Now `x` is at the front of `q2`.
2. Move every element from `q1` into `q2`, one by one. They line up behind `x`, keeping their old order.
3. Swap `q1` and `q2`. `q1` now holds all elements with the newest one in front, and `q2` is empty again.

### Walkthrough (push 1, push 2, push 3)

| Operation | q2 after step 1 | q2 after step 2 | q1 after swap (front → back) |
| --------- | --------------- | --------------- | ---------------------------- |
| push(1)   | [1]             | [1]             | [1]                          |
| push(2)   | [2]             | [2, 1]          | [2, 1]                       |
| push(3)   | [3]             | [3, 2, 1]       | [3, 2, 1]                    |

`top()` returns `3`, and `pop()` removes `3`, which is exactly LIFO behaviour.

---

## Solution (Python)

```python
from collections import deque


class MyStack:

    def __init__(self):
        # q1 holds the stack, front of q1 = top of stack.
        # q2 is a temporary helper used only during push.
        self.q1 = deque()
        self.q2 = deque()

    def push(self, x: int) -> None:
        # 1. Put the new element into the empty helper queue.
        self.q2.append(x)
        # 2. Move all existing elements behind it.
        while self.q1:
            self.q2.append(self.q1.popleft())
        # 3. Swap so q1 is the main queue again and q2 is empty.
        self.q1, self.q2 = self.q2, self.q1

    def pop(self) -> int:
        return self.q1.popleft()

    def top(self) -> int:
        return self.q1[0]

    def empty(self) -> bool:
        return len(self.q1) == 0


# Your MyStack object will be instantiated and called as such:
# obj = MyStack()
# obj.push(x)
# param_2 = obj.pop()
# param_3 = obj.top()
# param_4 = obj.empty()
```

Only queue operations are used: `append` (push to back), `popleft` (pop from front), `[0]` (peek front) and `len` (size).

### Complexity

| Operation | Time | Space                              |
| --------- | ---- | ---------------------------------- |
| `push`    | O(n) | O(n) total for the stored elements |
| `pop`     | O(1) |                                    |
| `top`     | O(1) |                                    |
| `empty`   | O(1) |                                    |

---

## Follow-up: One Queue

The same effect is possible with a single queue. After appending `x`, rotate the queue `size - 1` times (pop from front and push to back) so `x` ends up at the front.

```python
from collections import deque


class MyStack:

    def __init__(self):
        self.q = deque()

    def push(self, x: int) -> None:
        self.q.append(x)
        for _ in range(len(self.q) - 1):
            self.q.append(self.q.popleft())

    def pop(self) -> int:
        return self.q.popleft()

    def top(self) -> int:
        return self.q[0]

    def empty(self) -> bool:
        return not self.q
```

Same complexity: `push` is O(n), everything else is O(1).

---

## Solution (Java)

```java
import java.util.LinkedList;
import java.util.Queue;

class MyStack {
    private Queue<Integer> q1;
    private Queue<Integer> q2;

    public MyStack() {
        q1 = new LinkedList<>();
        q2 = new LinkedList<>();
    }

    public void push(int x) {
        q2.offer(x);
        while (!q1.isEmpty()) {
            q2.offer(q1.poll());
        }
        Queue<Integer> temp = q1;
        q1 = q2;
        q2 = temp;
    }

    public int pop() {
        return q1.poll();
    }

    public int top() {
        return q1.peek();
    }

    public boolean empty() {
        return q1.isEmpty();
    }
}
```
