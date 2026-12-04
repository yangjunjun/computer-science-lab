"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { simulate } = require("../../chapter-04/src/demo");
const { matrixAddresses, predictedCycles, amdahl } = require("../src/demo");
test("orders visit identical cells using different strides", () => {
    assert.deepEqual(matrixAddresses(2, 3), [0, 4, 8, 12, 16, 20]);
    assert.deepEqual(matrixAddresses(2, 3, { columnFirst: true }), [0, 12, 4, 16, 8, 20]);
});
test("for this cache, row traversal lowers modeled access cost", () => {
    const row = simulate(matrixAddresses(8, 8));
    const column = simulate(matrixAddresses(8, 8, { columnFirst: true }));
    assert.equal(row.misses, 16);
    assert.equal(column.misses, 64);
    assert.ok(predictedCycles(row) < predictedCycles(column));
});
test("Amdahl bounds a partial speedup", () => {
    assert.equal(amdahl(0.4, 2), 1.25);
    assert.equal(amdahl(0.5, Infinity), 2);
    assert.throws(() => amdahl(1.5, 2), RangeError);
});
