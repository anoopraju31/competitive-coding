// function longestSubarray(nums: number[]): number {
//     let l = 0;
//     let r = 0;
//     let count = 0;
//     let idx = -1;
//     let n = 0;
//     let i = 1;

//     while (i < nums.length) {
//         if (nums[i] < nums[i - 1]) {
//             if (idx !== -1) {
//                 count = Math.max(count, r - l + 1);
//                 l = idx;
//                 r = idx;
//                 i = idx;
//                 nums[idx] = n;
//                 idx = -1;
//             } else {
//                 idx = i;
//                 n = nums[i];
//                 nums[i] = nums[i - 1];
//                 r++;
//             }
//         } else r++;

//         i++;
//     }

//     count = Math.max(count, r - l + 1);

//     if (idx !== -1) nums[idx] = n;

//     l = nums.length - 1;
//     r = nums.length - 1;
//     idx = -1;
//     i = nums.length - 2;

//     while (i >= 0) {
//         if (nums[i] > nums[i + 1]) {
//             if (idx !== -1) {
//                 count = Math.max(count, r - l + 1);
//                 l = idx;
//                 r = idx;
//                 i = idx;
//                 nums[idx] = n;
//                 idx = -1;
//             } else {
//                 idx = i;
//                 n = nums[i];
//                 nums[i] = nums[i + 1];
//                 l--;
//             }
//         } else l--;

//         i--;
//     }

//     count = Math.max(count, r - l + 1);

//     return count;
// };

function longestSubarray(nums: number[]): number {
    const len = nums.length;
    if (len <= 2) return len;

    const scan = (get: (i: number) => number): number => {
        let best = 1;
        let start = 0;      // window start
        let idx = -1;       // index of the replaced element in the window, -1 if none
        let prev = get(0);  // previous element's value (after any replacement)

        for (let i = 1; i < len; i++) {
            const cur = get(i);
            if (cur >= prev) { prev = cur; continue; }

            if (idx === -1) {   // first drop: raise cur to prev (prev stays the same)
                idx = i;
                continue;
            }

            // second drop: close the window and restart at idx with its original value
            best = Math.max(best, i - start);
            start = idx;
            const before = i - 1 === idx ? get(idx) : prev;
            if (cur >= before) { prev = cur; idx = -1; }
            else { prev = before; idx = i; }
        }
        return Math.max(best, len - start);
    };

    return Math.max(
        scan(i => nums[i]),            // replace the later element
        scan(i => -nums[len - 1 - i])  // mirror: replace the earlier element
    );
}
