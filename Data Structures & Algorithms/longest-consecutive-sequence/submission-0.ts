class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {

        const numSet : Set<number> = new Set(nums);

        return nums
            .filter(n => !numSet.has(n - 1))
            .map(n => {
                let base = n
                while (numSet.has(base)) base++;
                return base - n
            })
            .reduce((acc, n) => n > acc ? n : acc, 0)
    }
}
