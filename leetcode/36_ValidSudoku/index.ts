// function isValidSudoku(board: string[][]): boolean {

//     for (let i = 0; i < 9; i++) {
//         const row = new Map();

//         for (let j = 0; j < 9; j++) {
//             if (board[i][j] === '.') continue;
//             if (row.has(board[i][j])) return false;
            
//             row.set(board[i][j], 1);
//         }
//     }

//     for (let i = 0; i < 9; i++) {
//         const col = new Map();

//         for (let j = 0; j < 9; j++) {
//             if (board[j][i] === '.') continue;
//             if (col.has(board[j][i])) return false;
            
//             col.set(board[j][i], 1);
//         }
//     }

//     for (let i = 0; i < 3; i++) {
//         for (let j = 0; j < 3; j++) {
//             const block = new Map();

//             for (let k = 0; k < 3; k++) {
//                 const row = i * 3 + k;
                
//                 for (let l = 0; l < 3; l++) {
//                     const col = j * 3 + l;

//                     if (board[row][col] === '.') continue;
//                     if (block.has(board[row][col])) return false;
                    
//                     block.set(board[row][col], 1)
//                 }
//             }
//         }
//     }

//     return true;
// };


function isValidSudoku(board: string[][]): boolean {
    const rows = Array.from({ length: 9 }, () => new Set<string>());
    const cols = Array.from({ length: 9 }, () => new Set<string>());
    const boxes = Array.from({ length: 9 }, () => new Set<string>());

    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            const v = board[r][c];

            if (v === '.') continue;

            const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);

            if (rows[r].has(v) || cols[c].has(v) || boxes[b].has(v)) return false;

            rows[r].add(v);
            cols[c].add(v);
            boxes[b].add(v);
        }
    }

    return true;
}