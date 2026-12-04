"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { Store } = require("../src/demo");

test("a transaction keeps its snapshot, sees its own writes, and detects write-write conflict", () => {
    const store = new Store([["x", 0]]);
    const a = store.begin();
    const b = store.begin();
    a.write("x", 7);
    assert.equal(a.read("x"), 7);
    assert.equal(b.read("x"), 0);
    assert.equal(a.commit(), true);
    assert.equal(b.read("x"), 0);
    b.write("x", 9);
    assert.equal(b.commit(), false);
    assert.throws(() => b.read("x"), /closed/);
    assert.equal(store.begin().read("x"), 7);
});

test("disjoint writes can both commit while violating a cross-key invariant", () => {
    const store = new Store([["alice", true], ["bob", true]]);
    const alice = store.begin();
    const bob = store.begin();
    assert.equal(alice.read("bob"), true);
    assert.equal(bob.read("alice"), true);
    alice.write("alice", false);
    bob.write("bob", false);
    assert.equal(alice.commit(), true);
    assert.equal(bob.commit(), true);
    const view = store.begin();
    assert.equal(view.read("alice") || view.read("bob"), false);
});
