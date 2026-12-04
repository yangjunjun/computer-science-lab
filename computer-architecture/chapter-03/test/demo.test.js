"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { schedule, program } = require("../src/demo");
test("forwarding removes the ALU stall but not a load-use stall", () => {
    assert.deepEqual(schedule(program).rows.map(row => row.stalls), [0, 1, 0]);
    assert.equal(schedule(program).cycles, 8);
    assert.deepEqual(schedule(program, { forwarding: false }).rows.map(row => row.stalls), [0, 2, 2]);
});
test("independent instruction in the load delay slot avoids a bubble", () => {
    const [load, use] = program;
    const independent = { name: "independent", kind: "alu", dest: "r4" };
    assert.equal(schedule([load, independent, use]).stalls, 0);
});
test("uses the last writer and accepts an empty stream", () => {
    assert.equal(schedule([]).cycles, 0);
    const [load, use] = program;
    assert.equal(schedule([load, { name: "overwrite r1", kind: "alu", dest: "r1" }, use]).stalls, 0);
});
