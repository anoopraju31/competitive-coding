// function distributeCandies(candyType: number[]): number {
//     const n: number = candyType.length;
//     const allowedCandyCount: number = n / 2;
//     const candyCountByType = new Map<number, number>();

//     for (const candy of candyType) 
//         candyCountByType.set(candy, (candyCountByType.get(candy) || 0) + 1)

//     const numberOfTypes = candyCountByType.size;

//     return Math.min(allowedCandyCount, numberOfTypes);
// };


function distributeCandies(candyType: number[]): number {
    const n: number = candyType.length;
    const allowedCandyCount: number = n / 2;
    const set = new Set();
    
    for (let i = 0; i < n; i++) {
        if (!set.has(candyType[i])) set.add(candyType[i]);
        if (set.size >= allowedCandyCount) break;
    }

    return Math.min(allowedCandyCount, set.size);
}