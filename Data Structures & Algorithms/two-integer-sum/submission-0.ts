class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const seen : Map<number, number> = new Map<number, number>;
        for (let i : number = 0; i <= nums.length; i++) {
            const elem : number = nums[i];
            const want : number = seen.get(target - elem);
            if (want !== undefined) return [want, i];
            seen.set(elem, i);
        }
    }
}
