function findNumbers(nums: number[]): number {
    const strings: string[] = nums.map(String)
    let cnt = 0;
    for(let i = 0; i < nums.length; i++) {
        if (strings[i].length %2 === 0) cnt++;
    }

    return cnt;
};