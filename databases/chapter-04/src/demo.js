"use strict";

// Single-process exercise: snapshot reads + first-committer-wins for writes.
class Store {
    constructor(entries = []) {
        this.clock = 0;
        this.versions = new Map(Array.from(entries, ([key, value]) => [key, [{ at: 0, value }]]));
    }

    begin() { return new Transaction(this, this.clock); }

    valueAt(key, snapshot) {
        return this.versions.get(key)?.findLast(version => version.at <= snapshot)?.value;
    }

    commit(snapshot, writes) {
        for (const key of writes.keys()) {
            const latest = this.versions.get(key)?.at(-1);
            if (latest && latest.at > snapshot) return false;
        }
        if (writes.size === 0) return true;
        const at = ++this.clock;
        for (const [key, value] of writes) {
            if (!this.versions.has(key)) this.versions.set(key, []);
            this.versions.get(key).push({ at, value });
        }
        return true;
    }
}

class Transaction {
    constructor(store, snapshot) {
        this.store = store;
        this.snapshot = snapshot;
        this.writes = new Map();
        this.open = true;
    }

    assertOpen() {
        if (!this.open) throw new Error("transaction is closed");
    }

    read(key) {
        this.assertOpen();
        return this.writes.has(key) ? this.writes.get(key) : this.store.valueAt(key, this.snapshot);
    }

    write(key, value) {
        this.assertOpen();
        if (typeof value !== "boolean" && typeof value !== "number") {
            throw new TypeError("this demo supports immutable boolean and number values");
        }
        this.writes.set(key, value);
    }

    commit() {
        this.assertOpen();
        this.open = false;
        return this.store.commit(this.snapshot, this.writes);
    }
}

module.exports = { Store };

if (require.main === module) {
    const store = new Store([["alice", true], ["bob", true]]);
    const alice = store.begin();
    const bob = store.begin();
    if (alice.read("bob")) alice.write("alice", false);
    if (bob.read("alice")) bob.write("bob", false);
    console.log("committed:", alice.commit(), bob.commit()); // true true
    const check = store.begin();
    console.log("doctors on call:", Number(check.read("alice")) + Number(check.read("bob"))); // 0
}
