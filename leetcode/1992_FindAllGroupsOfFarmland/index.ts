// function findFarmland(land: number[][]): number[][] {
//     const m = land.length;
//     const n = m > 0 ? land[0].length : 0;

//     // Finding all the groups in a row
//     const getRowGroups = (cols: number[], row: number): number[][] => {
//         const groups: number[][] = [];
//         let check = false;

//         for (let i = 0; i < n; i++) {
//             if (cols[i] === 0) {
//                 if (!check) continue;

//                 groups[groups.length - 1].push(row, i - 1);
//                 check = false;
//             } else {
//                 if (check) continue;

//                 check = true;
//                 groups.push([row, i])
//             }

//         }

//         if (check) groups[groups.length - 1].push(row, n - 1);

//         return groups;
//     }

//     let prev = getRowGroups(land[0], 0);
//     const res: number[][] = [];

//     for (let i = 1; i < m; i++) {
//         const curr: number[][] = getRowGroups(land[i], i);

//         // current row has no groups
//         if (curr.length === 0) {
//             res.push(...prev);
//             prev = curr;
//             continue
//         }
        
//         const pm: Record<number, boolean> = {};
//         const cm: Record<number, boolean> = {};

//         for (let j = 0; j < prev.length; j++) {
//             for (let k = 0; k < curr.length; k++) {
//                 if (cm[k]) continue;
//                 if (curr[k][1] === prev[j][1] && curr[k][3] === prev[j][3]) {
//                     curr[k][0] = prev[j][0];
//                     pm[j] = true;
//                     cm[k] = true;
//                     break;
//                 } else if (curr[k][1] < prev[j][1] && curr[k][3] < prev[j][3]) continue
//                 else {
//                     res.push(prev[j]);
//                     pm[j] = true;
//                     break;
//                 }

//             }
//         }

//         for (let j = 0; j < prev.length; j++) 
//             if (!pm[j]) 
//                 res.push(prev[j])
        
//         prev = curr
//     }

//     res.push(...prev);

//     return res;
// };

function findFarmland(land: number[][]): number[][] {
    const m = land.length;
    const n = m > 0 ? land[0].length : 0;
    const groups: number[][] = [];

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (land[i][j] === 0) continue;
            if (i > 0 && land[i - 1][j] === 1) continue;
            if (j > 0 && land[i][j - 1] === 1) continue;

            let bottom = i;
            while ( bottom + 1 < m && land[bottom + 1][j] === 1) bottom++;

            let right = j;
            while (right + 1 < n && land[i][right + 1]) right++;

            groups.push([i, j, bottom, right]);
        }
    }

    return groups;
}