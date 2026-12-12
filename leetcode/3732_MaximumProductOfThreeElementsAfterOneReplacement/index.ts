function maxProduct(nums: number[]): number {
    let l: number = 0;
    let r: number = 0;

    for (let i = 0; i < nums.length; i++) {
        const num: number = Math.abs(nums[i]);

        if (num >= l) {
            r = r <= l? l : r;
            l = num;
        } else if (num >= r) r = num
    }

    return l * r * 100000
};