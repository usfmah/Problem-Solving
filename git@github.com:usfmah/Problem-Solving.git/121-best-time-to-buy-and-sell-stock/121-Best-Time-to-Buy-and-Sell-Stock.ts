function maxProfit(prices: number[]): number {
    let minNum: number = prices[0];
    let maxPr: number = 0;
    for (let i = 0; i < prices.length; i++) {
        let pr = prices[i] - minNum;
        if(prices[i] < minNum) minNum = prices[i];
        if (pr > maxPr) maxPr = pr;
    }

    return maxPr;
}