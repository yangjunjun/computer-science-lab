"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { run, sumProgram } = require("../src/demo");
test("counter loop branches and stores its sum", () => {
    const result = run(sumProgram, { memory: [4, 0] });
    assert.deepEqual(result.memory, [4, 10]);
    assert.equal(result.trace.filter(row => row.pc === 5).length, 4);
});
test("zero skips the loop and invalid addresses fail", () => {
    const zero = run(sumProgram, { memory: [0, 42] });
    assert.deepEqual(zero.memory, [0, 0]);
    assert.equal(zero.trace.length, 5);
    assert.throws(() => run([["load", "a", 8]]), /Bad address/);
});
test("nonterminating instruction stream is bounded", () => {
    assert.throws(() => run([["jump-nonzero", 0]], { maxSteps: 5 }), /Step limit/);
});
