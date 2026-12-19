function kidsWithCandies(candies: number[], extraCandies: number): boolean[] {
    const n = candies.length;
    const result: boolean[] = [];
    let h = -Infinity;

    for (let i = 0; i < n; i++) 
        if (candies[i] > h) h = candies[i];

    for (let i = 0; i < n; i++)
        result.push(candies[i] + extraCandies >= h);

    return result;
};