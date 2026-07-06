class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        const lens : number[] = strs.map((s) => s.length);
        return lens.join(',').concat('#', strs.join(''))
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        const idx : number = str.indexOf('#');

        const lenStrs : string = str.slice(0, idx);
        if (!lenStrs) return [];

        const lens : number[] = lenStrs.split(',').map(Number);
        const payload : string = str.slice(idx + 1);

        return lens.reduce(
            (acc, n : number) => {
                const prv : number = acc.off;
                acc.res.push(payload.slice(prv, acc.off = prv + n))
                return acc;
            },
            { off: 0, res: [] }
        ).res

    }
}
