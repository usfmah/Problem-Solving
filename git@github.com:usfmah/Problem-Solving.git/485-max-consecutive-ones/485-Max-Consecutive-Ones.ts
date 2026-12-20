function findMaxConsecutiveOnes(nums: number[]): number {
    const arrofCounts: number[] = [];
    let cnt = 0;

    for(let i = 0; i < nums.length; i++) {
        if (nums[i] === 1) cnt++; 
        if (nums[i] === 0) {
            arrofCounts.push(cnt);
            cnt = 0; 
            continue;
        }
    }

        arrofCounts.push(cnt);


    const max: number = Math.max(...arrofCounts); 

    return max; 
};