//  Hash map
// Time: O(n)
// Space: O(n)
// function findTheDifference(s: string, t: string): string {
//   const tmap = new Map<string, number>();
  
//   for (let i = 0; i < t.length; i++) 
//     tmap.set(t[i], (tmap.get(t[i]) || 0) + 1);
  
//   for (let i = 0; i < s.length; i++)  
//     tmap.set(s[i], (tmap.get(s[i]) || 0) - 1);
  
//   for (const [k, v] of tmap.entries())
//     if (v === 1) return k

//   return '';
// };

// Bit Manipulation
// Time: O(n)
// Space: O(1)
// function findTheDifference(s: string, t: string): string {
//   let x = 0;

//   for (let i = 0; i < s.length; i++) {
//     x ^= s.charCodeAt(i) ^ t.charCodeAt(i);
//   }
//   x ^= t.charCodeAt(t.length - 1);

//   return String.fromCharCode(x);
// };

// Sum Difference
// Time: O(n)
// Space: O(1)
function findTheDifference(s: string, t: string): string {
  let diff = 0;
  for (let i = 0; i < s.length; i++) 
    diff += t.charCodeAt(i) - s.charCodeAt(i);
  
  diff += t.charCodeAt(t.length - 1);
  return String.fromCharCode(diff);
};

// Sorting
// Time: O(nlogn)
// Space: O(n)
// var findTheDifference = function(s, t) {
//     const a = s.split('').sort();
//     const b = t.split('').sort();

//     for (let i = 0; i < a.length; i++) {
//         if (a[i] !== b[i]) return b[i];
//     }
//     return b[b.length - 1];
// };