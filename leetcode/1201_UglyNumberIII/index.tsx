// Approach 1: Burte Force
// function nthUglyNumber(n: number, a: number, b: number, c: number): number {
//     let init = 2;
//     let count = 0;

//     while (count < n) {
//         const amod = init % a;
//         const bmod = init % b;
//         const cmod = init % c;

//         if (amod === 0 || bmod === 0 || cmod === 0) count++;

//         init++;
//     }

//     return --init;
// };

function nthUglyNumber(n: number, a: number, b: number, c: number): number {
    const ab = lcm(a, b);
    const bc = lcm(b, c);
    const ac = lcm(a, c);
    const abc = lcm(ab, c);

    const count = (x: number) =>
        Math.floor(x / a) + Math.floor(x / b) + Math.floor(x / c)
        - Math.floor(x / ab) - Math.floor(x / bc) - Math.floor(x / ac)
        + Math.floor(x / abc);

    let lo = 1;
    let hi = 2e9;

    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (count(mid) >= n) hi = mid;
        else lo = mid + 1;
    }

    return lo;
};

function gcd(x: number, y: number) {
    if (y === 0) return x;
    return gcd(y, x % y);
}

function lcm(x: number, y: number) {
    return (x / gcd(x, y)) * y;
}
