"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { hashJoin, totalsByRegion } = require("../src/demo");

test("an equijoin preserves duplicate matches and never joins null keys", () => {
    const rows = [{ id: 1 }, { id: 1 }, { id: null }];
    const matches = hashJoin(rows, rows, row => row.id, row => row.id);
    assert.equal(matches.length, 4);
    assert.ok(matches.every(({ left, right }) => left.id === 1 && right.id === 1));
});

test("filters draft orders, drops unmatched rows, and sums paid amounts by region", () => {
    const customers = [{ id: 1, region: "E" }, { id: 2, region: "E" }, { id: 3, region: "W" }];
    const make = (customerId, amount, status = "paid") => ({ customerId, amount, status });
    const orders = [make(1, 5), make(2, 6), make(3, 7), make(1, 80, "draft"), make(4, 99)];
    assert.deepEqual(totalsByRegion(customers, orders), new Map([["E", 11], ["W", 7]]));
});
