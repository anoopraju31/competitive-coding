function minimumCost(nums: number[], cost: number[], k: number): number {
    const n = nums.length;

    // Prefix sums (1-indexed)
    const P: number[] = new Array(n + 1).fill(0);
    const C: number[] = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        P[i + 1] = P[i] + nums[i];
        C[i + 1] = C[i] + cost[i];
    }

    const totalCost = C[n];
    const dp: number[] = new Array(n + 1).fill(Infinity);
    dp[0] = 0;

    for (let i = 1; i <= n; i++) {
        for (let j = 0; j < i; j++) {
            // Last subarray is nums[j..i-1]
            const val = dp[j] + P[i] * (C[i] - C[j]) + k * (totalCost - C[j]);
            if (val < dp[i]) dp[i] = val;
        }
    }

    return dp[n];
}