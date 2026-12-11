var findWords = function (words: string[]) {
  const rows = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];

  // Map each letter (a–z) to its row: 0, 1 or 2
  const rowOf = new Array(26);
  for (let r = 0; r < rows.length; r++) {
    for (const ch of rows[r]) {
      rowOf[ch.charCodeAt(0) - 97] = r;
    }
  }

  const result = [];
  for (const word of words) {
    // | 32 turns an uppercase ASCII letter into lowercase
    const target = rowOf[(word.charCodeAt(0) | 32) - 97];
    let ok = true;
    for (let i = 1; i < word.length; i++) {
      if (rowOf[(word.charCodeAt(i) | 32) - 97] !== target) {
        ok = false;
        break;
      }
    }
    if (ok) result.push(word);
  }
  return result;
};