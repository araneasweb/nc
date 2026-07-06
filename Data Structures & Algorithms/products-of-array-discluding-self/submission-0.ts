class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {

        let lacc : number = 1;
        let leftProducts : number[] = nums.map(
            n => {
                const cur : number = lacc;
                lacc *= n
                return cur;
            }
        );

        let racc : number = 1;
        let rightProducts : number[] = [...nums]
            .reverse()
            .map(
                n => {
                    const cur : number = racc;
                    racc *= n
                    return cur;
                }
            ).reverse();

        return rightProducts.map((n, i) => n * leftProducts[i])
    }
}
