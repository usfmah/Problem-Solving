function productExceptSelf(nums: number[]): number[] {
    let product: number = 1;
    const ans: number[] = [];

    for(let i = 0; i < nums.length; i++) {
        ans.push(product);
        product *= nums[i];
    }

    product = 1;

    for (let i = nums.length -1; i >= 0; i--) {
        ans[i] *= product;
        product *= nums[i];
    }


    return ans;
}