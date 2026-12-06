function finalPrices(prices: number[]): number[] {
    const ans: number[] = [];
    const n = prices.length;

    for (let i = 0; i < n; i++) {
        let np = 0;

        for (let j = i + 1; j < n; j++) {
            if (prices[i] >= prices[j]) {
                np = prices[j];
                break;
            };
        };

        ans.push(Math.abs(prices[i] - np));
    };

    return ans;
};