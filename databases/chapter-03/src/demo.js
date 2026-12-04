"use strict";

// One-byte occupancy marker plus two little-endian signed 32-bit fields.
const SLOT_SIZE = 9;

class Page {
    constructor(size = 64) {
        if (!Number.isInteger(size) || size < SLOT_SIZE) throw new RangeError("invalid page size");
        this.bytes = Buffer.alloc(size);
    }

    get capacity() { return Math.floor(this.bytes.length / SLOT_SIZE); }

    offset(slot) {
        if (!Number.isInteger(slot) || slot < 0 || slot >= this.capacity) throw new RangeError("invalid slot");
        return slot * SLOT_SIZE;
    }

    insert(id, score) {
        assertInt32(id);
        assertInt32(score);
        for (let slot = 0; slot < this.capacity; slot++) {
            const offset = this.offset(slot);
            if (this.bytes[offset] !== 0) continue;
            this.bytes.writeInt32LE(id, offset + 1);
            this.bytes.writeInt32LE(score, offset + 5);
            this.bytes[offset] = 1;
            return slot;
        }
        return null;
    }

    read(slot) {
        const offset = this.offset(slot);
        if (this.bytes[offset] === 0) return null;
        return { id: this.bytes.readInt32LE(offset + 1), score: this.bytes.readInt32LE(offset + 5) };
    }

    remove(slot) {
        const offset = this.offset(slot);
        const existed = this.bytes[offset] === 1;
        this.bytes.fill(0, offset, offset + SLOT_SIZE);
        return existed;
    }
}

function assertInt32(value) {
    if (!Number.isInteger(value) || value < -(2 ** 31) || value >= 2 ** 31) {
        throw new RangeError("expected a signed 32-bit integer");
    }
}

class Heap {
    constructor(pageSize = 64) {
        this.pages = [new Page(pageSize)];
        this.pageSize = pageSize;
    }

    insert(id, score) {
        for (let page = 0; page < this.pages.length; page++) {
            const slot = this.pages[page].insert(id, score);
            if (slot !== null) return { page, slot };
        }
        const page = this.pages.length;
        const next = new Page(this.pageSize);
        const slot = next.insert(id, score);
        this.pages.push(next);
        return { page, slot };
    }

    read({ page, slot }) {
        if (!Number.isInteger(page) || page < 0 || page >= this.pages.length) throw new RangeError("invalid page");
        return this.pages[page].read(slot);
    }
}

module.exports = { Page, Heap };

if (require.main === module) {
    const heap = new Heap(18);
    const locations = [heap.insert(1, 80), heap.insert(2, -5), heap.insert(3, 95)];
    for (const rid of locations) console.log(rid, heap.read(rid));
    console.log("first page bytes:", heap.pages[0].bytes.toString("hex"));
}
