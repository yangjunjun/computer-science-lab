"use strict";

// An ordered in-memory index. The row offset stands in for a tuple location.
function buildIndex(rows) {
    return rows.map(({ price }, offset) => ({ price, offset })).sort((a, b) => a.price - b.price);
}

function lowerBound(index, price) {
    let lo = 0;
    let hi = index.length;
    while (lo < hi) {
        const mid = lo + Math.floor((hi - lo) / 2);
        if (index[mid].price < price) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

function choosePlan(rowCount, estimatedMatches) {
    if (!Number.isInteger(rowCount) || rowCount < 0 || !Number.isFinite(estimatedMatches)
        || estimatedMatches < 0 || estimatedMatches > rowCount) {
        throw new RangeError("invalid cardinality estimate");
    }
    const scanCost = rowCount;
    const indexCost = Math.ceil(Math.log2(rowCount + 1)) + 3 * estimatedMatches;
    return indexCost < scanCost ? "index range" : "table scan";
}

// Half-open interval [min, max): avoids overlap between adjacent ranges.
function query(rows, index, { min, max, estimatedMatches }) {
    if (!Number.isFinite(min) || !Number.isFinite(max) || min > max) {
        throw new RangeError("invalid price range");
    }
    const plan = choosePlan(rows.length, estimatedMatches);
    const result = plan === "table scan"
        ? rows.filter(row => min <= row.price && row.price < max)
        : index.slice(lowerBound(index, min), lowerBound(index, max)).map(entry => rows[entry.offset]);
    // Without ORDER BY, match sets are equal but result order can differ.
    return { plan, result };
}

module.exports = { buildIndex, lowerBound, choosePlan, query };

if (require.main === module) {
    const rows = Array.from({ length: 1000 }, (_, id) => ({ id, price: id % 100 }));
    const index = buildIndex(rows);
    for (const [min, max, estimate] of [[10, 11, 10], [10, 90, 800]]) {
        const { plan, result } = query(rows, index, { min, max, estimatedMatches: estimate });
        console.log(`[${min}, ${max}): ${plan}, found ${result.length} rows`);
    }
}
