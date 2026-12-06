function validArrangement(pairs: number[][]): number[][] {
    const adj = new Map<number, number[]>();
    const balance = new Map<number, number>(); // outDegree - inDegree

    for (const [u, v] of pairs) {
        if (!adj.has(u)) adj.set(u, []);
        adj.get(u)!.push(v);
        balance.set(u, (balance.get(u) ?? 0) + 1);
        balance.set(v, (balance.get(v) ?? 0) - 1);
    }

    // Start at the node with out - in = 1 if one exists (Eulerian path),
    // otherwise any node works (Eulerian circuit).
    let start = pairs[0][0];
    for (const [node, b] of balance) {
        if (b === 1) {
            start = node;
            break;
        }
    }

    // Iterative Hierholzer's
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