function longestArithmetic(nums: number[]): number {
    const a = nums, n = nums.length;
    const L = new Array<number>(n).fill(1);
    const R = new Array<number>(n).fill(1);

    for (let i = 1; i < n; i++) {
        L[i] = i === 1 ? 2 : (a[i] - a[i - 1] === a[i - 1] - a[i - 2] ? L[i - 1] + 1 : 2);
    }
    for (let i = n - 2; i >= 0; i--) {
        R[i] = i === n - 2 ? 2 : (a[i + 1] - a[i] === a[i + 2] - a[i + 1] ? R[i + 1] + 1 : 2);
    }

    let ans = Math.max(...L);
    for (let i = 0; i < n; i++) {
        if (i > 0) ans = Math.max(ans, L[i - 1] + 1);
        if (i < n - 1) ans = Math.max(ans, R[i + 1] + 1);
        if (i > 0 && i < n - 1 && (a[i + 1] - a[i - 1]) % 2 === 0) {
            const d = (a[i + 1] - a[i - 1]) / 2;
            const left = i >= 2 && a[i - 1] - a[i - 2] === d ? L[i - 1] : 1;
            const right = i + 2 < n && a[i + 2] - a[i + 1] === d ? R[i + 1] : 1;
            ans = Math.max(ans, left + 1 + right);
        }
    }
    return Math.min(ans, n);
}