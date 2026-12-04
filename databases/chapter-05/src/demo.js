"use strict";

class Disk {
    constructor() {
        this.wal = [];
        this.pages = new Map();
    }
}

// A durable prefix of the log and a no-steal policy (uncommitted data never
// reaches disk) let this exercise recover with redo alone.
class Engine {
    constructor(disk) {
        this.disk = disk;
        this.log = disk.wal.slice();
        this.nextTx = this.log.reduce((max, record) => Math.max(max, record.tx), 0) + 1;
        this.active = new Set();
    }

    begin() {
        const tx = this.nextTx++;
        this.active.add(tx);
        return tx;
    }

    append(type, tx, fields = {}) {
        if (!this.active.has(tx)) throw new Error("transaction is not active");
        const record = Object.freeze({ type, tx, lsn: this.log.length + 1, ...fields });
        this.log.push(record);
        return record.lsn;
    }

    write(tx, key, value) {
        if (!Number.isFinite(value)) throw new TypeError("expected a finite number");
        return this.append("put", tx, { key, value });
    }

    flushWal(through = this.log.length) {
        if (!Number.isInteger(through) || through < this.disk.wal.length || through > this.log.length) {
            throw new RangeError("invalid WAL flush position");
        }
        this.disk.wal = this.log.slice(0, through);
    }

    commit(tx) {
        const commitLsn = this.append("commit", tx);
        this.flushWal(commitLsn);
        this.active.delete(tx);
        return commitLsn;
    }

    flushPage(putLsn) {
        const put = this.disk.wal[putLsn - 1];
        const committed = this.disk.wal.some(record => record.type === "commit" && record.tx === put?.tx);
        if (!put || put.type !== "put" || !committed) {
            throw new Error("write-ahead rule: page requires durable put and commit records");
        }
        const stored = this.disk.pages.get(put.key);
        if (!stored || put.lsn > stored.lsn) this.disk.pages.set(put.key, { lsn: put.lsn, value: put.value });
    }

    recover() {
        const committed = new Set(this.disk.wal.filter(r => r.type === "commit").map(r => r.tx));
        for (const record of this.disk.wal) {
            if (record.type === "put" && committed.has(record.tx)) this.flushPage(record.lsn);
        }
    }
}

module.exports = { Disk, Engine };

if (require.main === module) {
    const disk = new Disk();
    const engine = new Engine(disk);
    const paid = engine.begin();
    engine.write(paid, "paid-total", 90);
    const draft = engine.begin();
    engine.write(draft, "draft-total", 12);
    engine.commit(paid); // durable WAL, neither page was flushed
    console.log("before recovery:", [...disk.pages]);
    new Engine(disk).recover();
    console.log("after recovery:", [...disk.pages]);
}
