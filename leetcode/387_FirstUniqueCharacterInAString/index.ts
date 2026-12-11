// Burute Force Approach
// function firstUniqChar(s: string): number {
//     let minCountIdx = -1;
//     let minCount = 0;
//     const n = s.length;
    
//     for (let i = 0; i < n; i++) {
//         let count = 0;
        
//         for (let j = 0; j < n; j++) {
//             if (s[i] === s[j]) count++;
//             if (count > 1) break;
//         }
        
//         if (count === 1) return i;
//     }

//     return -1;
// };

// Hash Map
// function firstUniqChar(s: string): number {
//     const map = new Map<string, number[]>();
//     const n = s.length;

//     for (let i = 0; i < n; i++) {
//         if (!map.has(s[i])) map.set(s[i], []);
//         const arr = map.get(s[i]);
//         arr.push(i)
//         map.set(s[i], arr);
//     }

//     let idx = n;
//     for (const [k, v] of map.entries()) 
//         if (v.length === 1 && v[0] < idx) 
//             idx = v[0];
    
//     return idx === n ? -1 : idx;
// }

// optimized using map
// function firstUniqChar(s: string): number {
//     const map = new Map<string, number>();
    
//     for (const ch of s) map.set(ch, (map.get(ch) || 0) + 1);

//     for (let i = 0; i < s.length; i++)
//         if (map.get(s[i]) === 1) return i;

//     return -1
// }

// optimized - array
// function firstUniqChar(s: string): number {
//     const count = new Array(26).fill(0);

//     for (const ch of s) count[ch.charCodeAt(0) - 97]++;

//     for (let i = 0; i < s.length; i++)
//         if (count[s.charCodeAt(i) - 97] === 1) return i;

//     return -1; 
// }

// boolean hash array - most optimized
function firstUniqChar(s: string): number {
    const repeats = new Array(26).fill(undefined);
    const n = s.length;
    
    for (let i = 0; i < s.length; i++) {
        const idx = s.charCodeAt(i) - 97;

        if (repeats[idx] === undefined) repeats[idx] = false;
        else repeats[idx] = true;
    }

    for (let i = 0; i < s.length; i++) {
        const idx = s.charCodeAt(i) - 97;

        if (repeats[idx] === false) return i;
    }

    return -1;
}