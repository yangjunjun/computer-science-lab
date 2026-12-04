"use strict";

function int8(value) {
    if (!Number.isSafeInteger(value)) throw new TypeError("Expected a safe integer");
    const unsigned = ((value % 256) + 256) % 256;
    return { bits: unsigned.toString(2).padStart(8, "0"), unsigned, signed: unsigned >= 128 ? unsigned - 256 : unsigned };
}

function wordBytes(value, littleEndian) {
    if (!Number.isInteger(value) || value < 0 || value > 0xffffffff) throw new RangeError("Expected uint32");
    const data = new DataView(new ArrayBuffer(4));
    data.setUint32(0, value, littleEndian);
    return Array.from(new Uint8Array(data.buffer));
}

function float32(value) {
    const data = new DataView(new ArrayBuffer(4));
    data.setFloat32(0, value);
    const word = data.getUint32(0);
    return { rounded: data.getFloat32(0), sign: word >>> 31, exponent: (word >>> 23) & 0xff, fraction: word & 0x7fffff };
}

if (require.main === module) {
    console.table([-1, -128, 127, 128, 255].map(input => ({ input, ...int8(input) })));
    console.log("Big endian:", wordBytes(0x01020304, false), "Little endian:", wordBytes(0x01020304, true));
    console.log("Float32 of 0.1:", float32(0.1));
}
module.exports = { int8, wordBytes, float32 };
