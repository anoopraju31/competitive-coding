function canMakeSubsequence(s: string, t: string): boolean {
    const n = s.length;
    let i0 = 0; // chars of s matched using NO replacement
    let i1 = 0; // chars of s matched using AT MOST one replacement

    for (const c of t) {
        // Extend the replacement-used path normally
        if (i1 < n && s[i1] === c) i1++;
        // Or spend the replacement now: turn s[i0] into c
        if (i0 < n) i1 = Math.max(i1, i0 + 1);
        // Extend the clean path
        if (i0 < n && s[i0] === c) i0++;
    }

    return i1 >= n;
};