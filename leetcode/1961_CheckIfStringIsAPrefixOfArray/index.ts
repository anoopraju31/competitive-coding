// function isPrefixString(s: string, words: string[]): boolean {
//     const n = s.length;
//     let i = 0;

//     for (let j = 0; j < words.length; j++) {
//         const word = words[j];
//         let k = 0; 

//         while (k < word.length) {
//             if (i >= n && k < word.length - 1) return false;
//             if (s[i] != word[k]) return false;
//             i++;
//             k++;
//         }

//         if (i >= n) return true;
//     }

//     return i >= n;
// };

function isPrefixString(s: string, words: string[]): boolean {
    let str = '';
    let i = 0;

    while (i < words.length && str.length < s.length)
        str += words[i++]

    return str === s
}