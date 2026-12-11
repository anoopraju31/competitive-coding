// function findRestaurant(list1: string[], list2: string[]): string[] {
//     const countMap = new Map<string, number>();
//     const list1Map = new Map<string, number>();
//     const list2Map = new Map<string, number>();

//     for (let i = 0; i < list1.length; i++) {
//         countMap.set(list1[i], (countMap.get(list1[i]) || 0) + 1)
//         list1Map.set(list1[i], i)
//     }

//     for (let i = 0; i < list2.length; i++) {
//         countMap.set(list2[i], (countMap.get(list2[i]) || 0) + 1)
//         list2Map.set(list2[i], i)
//     }

//     const commonStrs = [];
//     for(const [k, v] of countMap.entries()) 
//         if (v === 2) commonStrs.push(k)
    
//     let min = Infinity;
//     commonStrs.forEach(s => {
//         min = Math.min(min, list1Map.get(s) + list2Map.get(s));
//     })

//     const res = commonStrs.filter(s => list1Map.get(s) + list2Map.get(s) === min)

//     return res;
// };

function findRestaurant(list1: string[], list2: string[]): string[] {
    const [short, long] = list1.length >= list2.length ? [list1, list2] : [list2, list1];
    const map = new Map<string, number>();

    for (let i = 0; i < short.length; i++)
        map.set(short[i], i);

    let min: number = Infinity;
    let common: string[] = [];

    for (let i = 0; i < long.length; i++) {
        const j = map.get(long[i]);

        if (j != undefined) {
            const sum = i + j;

            if (sum < min) {
                min = sum;
                common = [long[i]];
            } else if (sum === min) 
                common.push(long[i]);
        }
    }

    return common;
};