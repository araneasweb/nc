class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        const lens : number[] = strs.map((s) => s.length);
        return strs.length.toString().concat('#', lens.join(','), '#', strs.join(''))
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        const fstIdx : number = str.indexOf('#');
        const sndIdx : number = str.indexOf('#', fstIdx + 1);

        const lenStrs : string = str.slice(fstIdx + 1, sndIdx);
        if (!lenStrs) return [];

        const lens : number[] = lenStrs.split(',').map(Number);
        const payload : string = str.slice(sndIdx + 1);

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
