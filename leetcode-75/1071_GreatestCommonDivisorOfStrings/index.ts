// function getT(str: string): string {
//     const n = str.length;
//     let t = n >= 1 ? str[0] : '';
//     let i = 1;

//     while (i < n) {
//         let j = 0;
//         let check = true;

//         while (j < t.length) {
//             if (t[j] != str[i + j]) {
//                 t = str.slice(0, i + j + 1);
//                 check = false;
//                 break;
//             }

//             j++;
//         }

//         i += check ? t.length : j + 1;
//     }

//     return t;
// }

function gcdOfStrings(str1: string, str2: string): string {
    // if (str1 + str2 != str2 + str1) return '';

    // let a = str1.length;
    // let b = str2.length;

    // while (b) [a, b] = [b, a % b];
    
    // return str1.slice(0, a);

    if (str1 + str2 !== str2 + str1) return "";

    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

    return str1.slice(0, gcd(str1.length, str2.length));
};

// var gcdOfStrings = function(str1, str2) {
//     const len1 = str1.length;
//     const len2 = str2.length;
//     const w = len1 < len2 ? str1 : str2;
//     for (let i = 0; i < w.length; i++) {
//         const res = i==0 ? w : w.slice(0,-i)
//         const r1=str1.replaceAll(res,'')
//         const r2=str2.replaceAll(res,'')
//         if(r1=='' && r2=='')
//             return res
//     }
//     return ''
// };