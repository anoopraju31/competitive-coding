function clearDigits(s: string): string {
    const stack: string[] = [];

    for (let i = 0; i < s.length; i++) {
        const ch = s[i];

        if ((ch >= '0' && ch <= '9') && stack.length > 0) {
            stack.pop();
            continue;
        }

        stack.push(ch);
    }

    return stack.join("")
};