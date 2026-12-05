// function resultingString(s: string): string {
//     const alphabets:Record<string, number> = {
//         a: 1,
//         b: 2,
//         c: 3, 
//         d: 4,
//         e: 5,
//         f: 6,
//         g: 7,
//         h: 8,
//         i: 9,
//         j: 10,
//         k: 11,
//         l: 12,
//         m: 13,
//         n: 14,
//         o: 15,
//         p: 16,
//         q: 17,
//         r: 18,
//         s: 19,
//         t: 20,
//         u: 21,
//         v: 22,
//         w: 23,
//         x: 24,
//         y: 25,
//         z: 26
//     };

//     if (s.length <= 1) return s;

//     const stack: string[] = [];
//     let top = 0;
//     let i = 1;

//     stack.push(s[0]);

//     while (i < s.length) {
//         const currPos = alphabets[stack[top]];
//         const currPosMod = alphabets[stack[top]] % 26;
//         const nextPos = alphabets[s[i]];
//         const nextPosMod = alphabets[s[i]] % 26;
//         const isAdjecentConsecutiveCharacters = Math.abs(currPos - nextPos) === 1 || Math.abs(currPosMod - nextPosMod) === 1;

//         if (isAdjecentConsecutiveCharacters) {
//             stack.pop();
//             top--;
//         } else {
//             stack.push(s[i]);
//             top++;
//         }

//         i++;
//     }

//     return stack.join("");
// };

function resultingString(s: string): string {
    const st:string[] = [];

    for (const ch of s) {
         if (st.length) {
            const d = Math.abs(st[st.length - 1].charCodeAt(0) - ch.charCodeAt(0));
            
            if (d === 1 || d === 25) {
                st.pop();
                continue;
            }
        }
        st.push(ch);
    }

    return st.join("");
}