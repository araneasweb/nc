class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        // const freq : Map<number, number> = new Map();
        // nums.forEach((i : number) => freq.set(i, (freq.get(i) ?? 0) + 1));
        const freq : Map<number, number> = nums.reduce(
            (acc, i) => acc.set(i, (acc.get(i) ?? 0) + 1),
            new Map()
        );
        const buckets : number[][] = Array.from(freq.entries()).reduce(
            (acc : number[][], [num, count] : [number, number]) => {
                acc[count] = (acc[count] || []).concat(num);
                return acc;
            }, 
            [] as number[][]
        );
        return buckets.reduceRight(
            (acc, bucket) => bucket ? acc.concat(bucket) : acc,
            [] as number[]
        ).slice(0,k);
    }
}