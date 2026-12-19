function mergeAlternately(word1: string, word2: string): string {
    const n1: number = word1.length;
    const n2: number = word2.length;

    let s: string = '';
    let i: number = 0;
    let j: number = 0;

    while (i < n1 && j < n2) {
        s += word1[i++];
        s += word2[j++];
    }
    while (i < n1) s += word1[i++];
    while (j < n2) s += word2[j++];

    return s;
};
