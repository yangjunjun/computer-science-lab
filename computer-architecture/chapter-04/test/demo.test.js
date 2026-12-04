"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { simulate } = require("../src/demo");
test("neighboring reads reuse a cache line", () => {
    const r = simulate([0, 4, 15, 16]);
    assert.deepEqual(r.trace.map(row => row.hit), [false, true, true, false]);
    assert.deepEqual(r.trace.map(row => row.offset), [0, 4, 15, 0]);
});
test("tags collide in a direct-mapped set but can coexist in two ways", () => {
    const addresses = [0, 64, 0, 64];
    assert.equal(simulate(addresses).misses, 4);
    assert.equal(simulate(addresses, { ways: 2 }).misses, 2);
});
test("a hit refreshes LRU order", () => {
    const r = simulate([0, 16, 0, 32, 0, 16], { sets: 1, ways: 2 });
    assert.deepEqual(r.trace.map(row => row.hit), [false, false, true, false, true, false]);
    assert.equal(r.trace[3].evictedTag, 1);
    assert.equal(r.trace[5].cold, false);
});
