class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const anagrams = {};
        strs.forEach((s) => {
            const key = Array(26).fill(0);
            for (let i = 0; i < s.length; i++) key[s.charCodeAt(i) - 97]++;
            (anagrams[key.toString()] ??= []).push(s)
        })
        return Object.values(anagrams);
    }
}


