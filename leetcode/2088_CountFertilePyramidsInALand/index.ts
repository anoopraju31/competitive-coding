function countPyramids(grid: number[][]): number {
    const count = (g: number[][]) => {
        const m = g.length, n = g[0].length;
        let below = g[m - 1].slice();   // dp of the row underneath
        let total = 0;
        for (let i = m - 2; i >= 0; i--) {
            const cur = new Array(n).fill(0);
            for (let j = 0; j < n; j++) {
                if (!g[i][j]) continue;
                cur[j] = (j > 0 && j < n - 1)
                    ? 1 + Math.min(below[j - 1], below[j], below[j + 1])
                    : 1;
                total += cur[j] - 1;
            }
            below = cur;
        }
        return total;
    };

    return count(grid) + count([...grid].reverse());
};