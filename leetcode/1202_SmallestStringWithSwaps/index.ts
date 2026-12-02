function smallestStringWithSwaps(s: string, pairs: number[][]): string {
    const n = s.length;
    const parent: number[] = Array.from({ length: n }, (_, i) => i);

    const find = (x: number): number => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }

        return x;
    }

    const union = (a: number, b: number): void => {
        const ra = find(a);
        const rb = find(b);

        if (ra !== rb) parent[ra] = rb;
    }

    for (const [a, b] of pairs) union(a, b);

    const groups = new Map<number, number[]>();
    for (let i = 0; i < n; i++) {
        const root = find(i);
        if (!groups.has(root)) groups.set(root, []);
        groups.get(root)!.push(i);
    }

    const res: string[] = new Array(n);
    for (const indices of groups.values()) {
        const chars = indices.map(i => s[i]).sort();

        for (let k = 0; k < indices.length; k++) res[indices[k]] = chars[k];
    }

    return res.join('');
};