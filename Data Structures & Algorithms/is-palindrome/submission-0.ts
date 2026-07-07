class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        const clean = s.toLowerCase().replaceAll(/[^a-z0-9]/g, "");

        let len = clean.length;

        for (let i = 0; i < Math.floor(len / 2); i++) {
            if (clean[i] !== clean[len - 1 - i]) return false;
        }

        return true;
    }
}
