function findErrorNums(nums: number[]): number[] {
    const n = nums.length;
    const map = new Array(n + 1).fill(0);

    for (let i = 0; i < n; i++)
        map[nums[i]]++;

    let duplicate = -1;
    for (let i = 1; i <= n; i++)
        if (map[i] === 2) {
            duplicate = i;
            break;
        };

    let missing = -1;
    for (let i = 1; i <= n; i++)
        if (map[i] === 0) {
            missing = i;
            break;
        };

    return [duplicate, missing];
};