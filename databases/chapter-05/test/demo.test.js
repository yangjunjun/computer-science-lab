"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { Disk, Engine } = require("../src/demo");

test("WAL is mandatory for page writes; restart redoes committed work but ignores durable uncommitted records", () => {
    const disk = new Disk();
    const db = new Engine(disk);
    const committed = db.begin();
    const uncommitted = db.begin();
    const put = db.write(committed, "a", 5);
    db.write(uncommitted, "b", 8);
    assert.throws(() => db.flushPage(put), /write-ahead rule/);
    db.flushWal();
    assert.throws(() => db.flushPage(put), /write-ahead rule/);
    db.commit(committed);
    const restart = new Engine(disk);
    restart.recover();
    assert.deepEqual(disk.pages.get("a"), { lsn: put, value: 5 });
    assert.equal(disk.pages.has("b"), false);
});

test("repeated recovery is idempotent and cannot overwrite a newer page with an old version", () => {
    const disk = new Disk();
    const db = new Engine(disk);
    const first = db.begin();
    const oldWrite = db.write(first, "x", 1);
    db.commit(first);
    const second = db.begin();
    const current = db.write(second, "x", 2);
    db.commit(second);
    db.flushPage(current);
    db.flushPage(oldWrite);
    const restart = new Engine(disk);
    restart.recover();
    restart.recover();
    assert.deepEqual([...disk.pages], [["x", { lsn: current, value: 2 }]]);
});
