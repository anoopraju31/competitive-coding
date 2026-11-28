// Approach 1: Brute Force 
// function findTheDistanceValue(arr1: number[], arr2: number[], d: number): number {
//     let count: number = 0;

//     for (let i = 0; i < arr1.length; i++) {
//         let check: boolean = true;

//         for (let j = 0; j < arr2.length; j++) {
//             if (Math.abs(arr1[i] - arr2[j]) <= d) {
//                 check = false;
//                 break;
//             }
//         }

//         if (check) count++;
//     }


//     return count;
// };

// Approach 2: Binary Search
function findTheDistanceValue(arr1: number[], arr2: number[], d: number): number {
    const sorted: number[] = [...arr2].sort((a, b) => a - b);
    let count: number = 0;

     for (const x of arr1) {
        let left = 0;
        let right = sorted.length;

        // Find the first element >= x - d
        while (left < right) {
            const mid = (left + right) >> 1;
            if (sorted[mid] < x - d) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }

        if (left === sorted.length || sorted[left] > x + d) {
            count++;
        }
    }
    
    return count;
}