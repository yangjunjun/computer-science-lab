"use strict";

// Read-only N-way set associative cache; each set tracks recency independently.
function simulate(addresses, { lineBytes = 16, sets = 4, ways = 1 } = {}) {
    if (![lineBytes, sets, ways].every(x => Number.isSafeInteger(x) && x > 0)) {
        throw new RangeError("Cache dimensions must be positive safe integers");
    }
    const banks = Array.from({ length: sets }, () => []);
    const seen = new Set();
    let hits = 0;
    const trace = addresses.map(address => {
        if (!Number.isSafeInteger(address) || address < 0) throw new RangeError("Expected a nonnegative byte address");
        const block = Math.floor(address / lineBytes);
        const set = block % sets;
        const tag = Math.floor(block / sets);
        const recency = banks[set];
        const index = recency.indexOf(tag);
        const hit = index >= 0;
        const cold = !seen.has(block);
        seen.add(block);
        let evictedTag = null;
        if (hit) {
            hits++;
            recency.splice(index, 1);
        } else if (recency.length === ways) {
            evictedTag = recency.shift();
        }
        recency.push(tag);
        return { address, block, offset: address % lineBytes, set, tag, hit, cold, evictedTag };
    });
    return { hits, misses: trace.length - hits, trace };
}
if (require.main === module) {
    const addresses = [0, 4, 64, 0, 64, 4];
    for (const ways of [1, 2]) {
        const result = simulate(addresses, { sets: 4, ways });
        console.log({ ways, hits: result.hits, misses: result.misses });
        console.table(result.trace);
    }
}
module.exports = { simulate };
