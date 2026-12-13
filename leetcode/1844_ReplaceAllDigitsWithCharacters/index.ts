// function replaceDigits(s: string): string {
//     let lastPos: number = 0;
//     for (let i = 0; i < s.length; i++) {
//         const chPos = s.charCodeAt(i);

//         if (chPos >= 48 && chPos <= 57)
//             s = s.slice(0, i) + String.fromCharCode(lastPos + chPos - 48) + s.slice(i + 1)

//         lastPos = chPos;
//     }

//     return s;
// };

// function replaceDigits(s: string): string {
//     const str: string[] = [];
//     let lastPos: number = 0;

//     for (let i = 0; i < s.length; i++) {
//         const chPos = s.charCodeAt(i);

//         if (chPos >= 48 && chPos <= 57)
//             str.push(String.fromCharCode(lastPos + chPos - 48))
//         else
//             str.push(s[i])

//         lastPos = chPos;
//     }

//     return str.join('');
// };


function replaceDigits(s: string): string {
    const str = s.split('');
    let lastPos: number = 0;

    for (let i = 0; i < s.length; i++) {
        const chPos = s.charCodeAt(i);

        if (chPos >= 48 && chPos <= 57)
            str[i] = String.fromCharCode(lastPos + chPos - 48);

        lastPos = chPos;
    }
    
    return str.join('');
}