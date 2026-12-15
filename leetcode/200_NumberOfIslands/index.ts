// function numIslands(grid: string[][]): number {
//     const m = grid.length;
//     const n = m > 0 ? grid[0].length : 0;
//     const check: number[][] = [];

//     for (let i = 0; i < m; i++)
//         check.push(new Array(n).fill(0));

//     const dfs = (i: number, j: number, c: number) => {
//         if (grid[i][j] === '0' || check[i][j] !== 0) return;

//         check[i][j] = c;

//         if (i - 1 >= 0 && grid[i - 1][j] === '1') dfs(i - 1, j, c);
//         if (j + 1 < n && grid[i][j + 1] === '1') dfs(i, j + 1, c);
//         if (i + 1 < m && grid[i + 1][j] === '1') dfs(i + 1, j, c);
//         if (j - 1 >= 0 && grid[i][j - 1] === '1') dfs(i, j - 1, c);

//         return
//     }

//     let count = 0;
//     for (let i = 0; i < m; i++) {
//         for (let j = 0; j < n; j++) {
//             if (grid[i][j] === '0') continue;
//             if (check[i][j] != 0) continue;
//             dfs(i, j, ++count);
//         }
//     }

//     return count
// }


function numIslands(grid: string[][]): number {
    const m = grid.length;
    const n = m > 0 ? grid[0].length : 0;

    function dfs(grid: string[][], r: number, c: number) {
        if (r < 0 || c < 0 || r >= m || c >= n || grid[r][c] === '0') return

        grid[r][c] = '0';

        dfs(grid, r + 1, c);
        dfs(grid, r - 1, c);
        dfs(grid, r, c + 1);
        dfs(grid, r, c - 1); 
    }

    let count = 0;
    for (let r = 0; r < m; r++)
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === '0') continue;
            dfs(grid, r, c);
            count++; 
        }

    return count;
}