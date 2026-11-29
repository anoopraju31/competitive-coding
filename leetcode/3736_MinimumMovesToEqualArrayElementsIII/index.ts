// Approach 1:
// function minMoves(nums: number[]): number {
//     let max: number = -Infinity;
//     let count: number = 0;

//     nums.forEach(n => max = n > max ? n : max);
//     nums.forEach(n => count += max - n);

//     return count;
// };

// Approach 2:
// function minMoves(nums: number[]): number {
//     let max: number = -Infinity;
//     let count: number = 0;

//     for (let i = 0; i < nums.length; i++) {
//         if (nums[i] > max) max = nums[i];
//     }

//     nums.forEach(n => count += max - n);

//     return count;
// };

// Approach 3:
function minMoves(nums: number[]): number {
    const n = nums.length;
    let max: number = -Infinity;
    let sum: number = 0;

    for (let i = 0; i < n; i++) {
        if (nums[i] > max) max = nums[i];
        sum += nums[i];
    }

    return max * n - sum;
};