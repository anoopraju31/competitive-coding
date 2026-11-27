// function longestMonotonicSubarray(nums: number[]): number {
//     if (nums.length === 1) return 1;

//     let hsi = -Infinity;
//     let csi = 1;
//     let hsd = -Infinity;
//     let csd = 1;

//     for (let i = 1; i < nums.length; i++) {
//         // Checking strictly increasing
//         if (nums[i] <= nums[i - 1]) csi = 1;
//         else csi++;

//         if (hsi < csi) hsi = csi;
        
//         // Checking strictly descreasing
//         if (nums[i] >= nums[i - 1]) csd = 1;
//         else csd++;

//         if (hsd < csd) hsd = csd;
//     }

//     return Math.max(hsd, hsi);
// };

function longestMonotonicSubarray(nums: number[]): number {
    let inc = 1;
    let dec = 1;
    let best = 1;

    for (let i = 1; i < nums.length; i++) {
        inc = nums[i] > nums[i - 1] ? inc + 1 : 1;
        dec = nums[i] < nums[i - 1] ? dec + 1 : 1;
        best = Math.max(best, inc, dec);
    }

    return best;
}
