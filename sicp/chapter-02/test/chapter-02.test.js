"use strict";

const assert = require("node:assert/strict");
const { test } = require("node:test");
const data = require("../src/2.1-data-abstraction");
const seq = require("../src/2.2-sequences");
const sym = require("../src/2.3-symbolic-data");
const complex = require("../src/2.4-multiple-representations");
const generic = require("../src/2.5-generic-arithmetic");

test("rational constructor owns normalization and invariants", () => {
    assert.equal(data.formatRat(data.makeRat(8n, -12n)), "-2/3");
    assert.equal(data.formatRat(data.addRat(data.makeRat(1n, 3n), data.makeRat(1n, 6n))), "1/2");
    assert.throws(() => data.makeRat(1n, 0n), /zero denominator/);
});

test("interval multiplication handles negative values; division excludes zero", () => {
    assert.deepEqual(data.mulInterval(data.interval(-2, 3), data.interval(4, 5)), { lo: -10, hi: 15 });
    assert.deepEqual(data.divInterval(data.interval(2, 4), data.interval(-2, -1)), { lo: -4, hi: -1 });
    assert.throws(() => data.divInterval(data.interval(2, 4), data.interval(-1, 1)), /contains zero/);
});

test("sequence interface composes; tree walk visits only leaves", () => {
    const xs = seq.list(1, 2, 3, 4);
    assert.deepEqual(seq.toArray(seq.map(x => x * x, seq.filter(x => x % 2 === 0, xs))), [4, 16]);
    assert.deepEqual(seq.leaves([1, [2, [], [3]], 4]), [1, 2, 3, 4]);
});

test("composed painter places inputs in both halves of the given frame", () => {
    const diagonal = seq.segmentPainter([[[0, 0], [1, 1]]]);
    const frame = { origin: [10, 20], xAxis: [8, 0], yAxis: [0, 6] };
    assert.deepEqual(seq.beside(diagonal, diagonal)(frame), [
        [[10, 20], [14, 26]], [[14, 20], [18, 26]],
    ]);
});

test("symbolic differentiation returns a simplified expression tree", () => {
    assert.deepEqual(sym.derivative(["*", "x", ["+", "x", 3]], "x"), ["+", ["+", "x", 3], "x"]);
    assert.equal(sym.derivative(["*", "y", 4], "x"), 0);
    assert.throws(() => sym.derivative(["unsupported", 1, 2], "x"), /unsupported operator/);
    assert.deepEqual(sym.intersectSorted([1, 3, 7], [3, 4, 7]), [3, 7]);
});

test("Huffman codes round trip and reject incomplete codewords", () => {
    const tree = sym.buildHuffman(new Map([["A", 5], ["B", 2], ["C", 1]]));
    assert.equal(sym.decode(sym.encode("CABAC", tree), tree).join(""), "CABAC");
    const code = sym.codesFor(tree).get("C");
    assert.throws(() => sym.decode(code.slice(0, -1), tree), /incomplete codeword/);
    const singleton = sym.buildHuffman(new Map([["A", 3]]));
    assert.deepEqual(sym.decode(sym.encode("AA", singleton), singleton), ["A", "A"]);
});

test("the same complex-number interface supports different representations", () => {
    const rectangular = complex.rect(3, 4);
    const polar = complex.polar(5, Math.atan2(4, 3));
    for (const operation of ["real", "imag", "magnitude", "phase"]) {
        assert.ok(Math.abs(complex.apply(operation, rectangular) - complex.apply(operation, polar)) < 1e-12);
    }
    assert.throws(() => complex.apply("other", polar), /no other/);
});

test("generic addition promotes exact integers in either argument position", () => {
    const two = generic.integer(2n);
    const third = generic.rational(1n, 3n);
    assert.equal(generic.format(generic.add(two, third)), "7/3");
    assert.equal(generic.format(generic.add(third, two)), "7/3");
    assert.throws(() => generic.applyGeneric("missing", two, third), /no missing/);
});

test("sparse polynomial addition combines equal powers and removes zero coefficients", () => {
    const p = new Map([[2, generic.integer(1n)], [0, generic.rational(1n, 3n)]]);
    const q = new Map([[2, generic.integer(-1n)], [1, generic.integer(2n)]]);
    const sum = generic.addPolynomials(p, q);
    assert.deepEqual([...sum].map(([degree, a]) => [degree, generic.format(a)]), [[0, "1/3"], [1, "2"]]);
    assert.equal(p.size, 2);
});
