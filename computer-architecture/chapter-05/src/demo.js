"use strict";

const { simulate } = require("../../chapter-04/src/demo");

function matrixAddresses(rows, columns, { columnFirst = false, cellBytes = 4 } = {}) {
    if (![rows, columns, cellBytes].every(n => Number.isSafeInteger(n) && n > 0)) {
        throw new RangeError("Expected positive safe integer dimensions and cell size");
    }
    if (!Number.isSafeInteger(rows * columns * cellBytes)) throw new RangeError("Matrix address range is too large");
    const addresses = [];
    for (let i = 0; i < (columnFirst ? columns : rows); i++) {
        for (let j = 0; j < (columnFirst ? rows : columns); j++) {
            const [row, column] = columnFirst ? [j, i] : [i, j];
            addresses.push((row * columns + column) * cellBytes);
        }
    }
    return addresses;
}

// Simple accounting model, not wall-clock measurement.
function predictedCycles({ hits, misses }, { hitCycles = 1, missCycles = 30 } = {}) {
    return hits * hitCycles + misses * missCycles;
}

function amdahl(fraction, improvement) {
    if (!Number.isFinite(fraction) || fraction < 0 || fraction > 1 || !(improvement >= 1)) {
        throw new RangeError("Expected fraction in [0, 1] and improvement >= 1");
    }
    return 1 / ((1 - fraction) + fraction / improvement);
}

if (require.main === module) {
    for (const columnFirst of [false, true]) {
        const result = simulate(matrixAddresses(8, 8, { columnFirst }), { lineBytes: 16, sets: 4 });
        console.log({ order: columnFirst ? "columns" : "rows", hits: result.hits, misses: result.misses, modeledCycles: predictedCycles(result) });
    }
    console.log("Speedup when a 40% portion runs twice as fast:", amdahl(0.4, 2));
}
module.exports = { matrixAddresses, predictedCycles, amdahl };
