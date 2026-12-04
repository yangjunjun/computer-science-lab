"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { buildIndex, choosePlan, query } = require("../src/demo");

test("row estimates change the chosen path for the same table", () => {
    assert.equal(choosePlan(1000, 3), "index range");
    assert.equal(choosePlan(1000, 500), "table scan");
});

test("both access paths return all duplicate boundary keys and exclude the upper bound", () => {
    const rows = Array.from({ length: 100 }, (_, id) => ({ id, price: (id * 7) % 11 }));
    const index = buildIndex(rows);
    const settings = { min: 2, max: 4 };
    const a = query(rows, index, { ...settings, estimatedMatches: 1 });
    const b = query(rows, index, { ...settings, estimatedMatches: 100 });
    assert.equal(a.plan, "index range");
    assert.equal(b.plan, "table scan");
    const ids = result => result.map(row => row.id).sort((x, y) => x - y);
    assert.deepEqual(ids(a.result), ids(b.result));
    assert.ok(a.result.some(row => row.price === 2));
    assert.ok(a.result.every(row => row.price === 2 || row.price === 3));
});
