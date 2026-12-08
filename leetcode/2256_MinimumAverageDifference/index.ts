function minimumAverageDifference(nums: number[]): number {
    const n = nums.length;
    let sum = 0;
    let lSum = 0;
    let minAbsDiff = Infinity;
    let minAbsDiffIdx = 0;

    for (const num of nums) sum += num;

    for (let i = 0; i < n; i++) {
        lSum += nums[i];

        const rSum = sum - lSum;
        const lCount = i + 1;
        const rCount = n - i - 1;
        const avgFirst = Math.floor(lSum / lCount);
        const avgLast = rCount > 0 ? Math.floor(rSum / rCount) : 0;
        const absDiff = Math.abs(avgFirst - avgLast);

        if (absDiff < minAbsDiff) {
            minAbsDiff = absDiff;
            minAbsDiffIdx = i;
        };
    };

    return minAbsDiffIdx;
};
