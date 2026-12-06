function multiply(num1: string, num2: string): string {
    const prods: number[][] = [];

    for (let i = num2.length -1; i >= 0; i--) {
        const row: number[] = [];
        const x = num2[i].charCodeAt(0) - 48;

        let rem = 0;
        let r = num2.length - 1 - i;

        while (r > 0) {
            row.push(0);
            r--;
        }

        for (let j = num1.length -1; j >= 0; j--) {
            const y = num1[j].charCodeAt(0) - 48;
            const prod = x * y + rem;

            row.push(prod % 10);
            rem = Math.floor(prod / 10);
        };

        if (rem) row.push(rem)

        rem = 0;
        prods.push(row)
    }

    const n = prods[prods.length - 1].length;
    let ans: number[] = [];
    let r = 0;

    for (let i = 0; i < n; i++) {
        let s = 0;
        
        for (let j = 0; j < prods.length; j++) {
            if (prods[j].length - 1 < i) continue;
            s += prods[j][i];
        }

        s += r;
        r = s > 9 ? Math.floor (s /10) : 0;
        ans.push(s % 10);
    }

    if (r) ans.push(r)
    
    let res = '';
    for (let i = ans.length -1; i >= 0; i--) {
        if (res.length === 0 && ans[i] === 0) continue;
        res += ans[i];
    }


    return res || '0';
};


function multiply2(num1: string, num2: string): string {
    if (num1 === "0" || num2 === "0") return "0";
    const m = num1.length, n = num2.length;
    const pos: number[] = new Array(m + n).fill(0);

    for (let i = m - 1; i >= 0; i--) {
        for (let j = n - 1; j >= 0; j--) {
            const mul = (num1.charCodeAt(i) - 48) * (num2.charCodeAt(j) - 48);
            const sum = mul + pos[i + j + 1];
            pos[i + j + 1] = sum % 10;
            pos[i + j] += Math.floor(sum / 10);
        }
    }

    let k = 0;
    while (k < pos.length - 1 && pos[k] === 0) k++;
    return pos.slice(k).join("");
}