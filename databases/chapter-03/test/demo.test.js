"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { Page, Heap } = require("../src/demo");

test("fixed-size page encodes signed fields and reuses deleted slots without moving other records", () => {
    const page = new Page(18);
    const first = page.insert(7, -2);
    const second = page.insert(8, 99);
    assert.equal(page.insert(9, 0), null);
    assert.deepEqual(page.read(first), { id: 7, score: -2 });
    assert.equal(page.remove(first), true);
    assert.equal(page.read(first), null);
    assert.equal(page.insert(9, 0), first);
    assert.deepEqual(page.read(second), { id: 8, score: 99 });
});

test("heap allocates an additional page and validates record addresses", () => {
    const heap = new Heap(9);
    assert.deepEqual(heap.insert(10, 5), { page: 0, slot: 0 });
    const second = heap.insert(11, 6);
    assert.deepEqual(second, { page: 1, slot: 0 });
    assert.deepEqual(heap.read(second), { id: 11, score: 6 });
    assert.throws(() => heap.read({ page: 1, slot: 1 }), /invalid slot/);
    assert.throws(() => heap.insert(12, 2 ** 31), /32-bit/);
});
