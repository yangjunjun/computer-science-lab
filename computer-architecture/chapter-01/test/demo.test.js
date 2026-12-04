"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { int8, wordBytes, float32 } = require("../src/demo");
test("same bits have signed and unsigned readings", () => {
    assert.deepEqual(int8(-1), { bits: "11111111", unsigned: 255, signed: -1 });
    assert.equal(int8(128).signed, -128);
    assert.equal(int8(-129).signed, 127);
});
test("endianness reverses byte order, not bits", () => {
    assert.deepEqual(wordBytes(0x01020304, false), [1, 2, 3, 4]);
    assert.deepEqual(wordBytes(0x01020304, true), [4, 3, 2, 1]);
});
test("binary32 exposes rounding, sign and exponent", () => {
    assert.equal(float32(0.1).rounded, Math.fround(0.1));
    assert.notEqual(float32(0.1).rounded, 0.1);
    assert.deepEqual(float32(-1.5), { rounded: -1.5, sign: 1, exponent: 127, fraction: 0x400000 });
});
