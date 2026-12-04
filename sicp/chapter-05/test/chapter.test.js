"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { assemble, run, arithmetic, gcdMachine, factorialMachine } = require("../src/machine");
const { compile } = require("../src/compiler");

test("GCD updates register pairs and uses constant stack space", () => {
    const result = gcdMachine(206, 40, { trace: true });
    assert.equal(result.registers.a, 2);
    assert.equal(result.registers.b, 0);
    assert.equal(result.maxDepth, 0);
    assert.equal(result.steps, result.history.length);
    assert.deepEqual(result.history.filter(r => r.instruction[0] === "goto")
        .map(r => [r.registers.a, r.registers.b]), [[40, 6], [6, 4], [4, 2], [2, 0]]);
    assert.equal(gcdMachine(0, 7).registers.a, 7);
    assert.throws(() => gcdMachine(-1, 10), RangeError);
});

test("recursive machine restores return targets and saved arguments", () => {
    const result = factorialMachine(5, { trace: true });
    assert.equal(result.registers.value, 120);
    assert.equal(result.maxDepth, 10);
    assert.equal(result.history.at(-1).stackDepth, 0);
    assert.equal(factorialMachine(0).registers.value, 1);
    assert.throws(() => factorialMachine(19), RangeError);
});

test("assembly and execution reject invalid controller states", () => {
    assert.throws(() => assemble([["goto", "nowhere"]]), /Unknown label/);
    assert.throws(() => run([["restore", "a"], ["halt"]]), /Stack underflow/);
    assert.throws(() => run([["label", "loop"], ["goto", "loop"]], {}, {}, { maxSteps: 3 }), /Step limit/);
    assert.throws(() => run([["op", "x", "constructor"], ["halt"]]), /Unknown operation/);
});

test("compilation preserves nested, noncommutative operand order", () => {
    const ast = { operator: "-", left: 10, right: { operator: "-", left: 4, right: 1 } };
    const result = run(compile(ast), {}, arithmetic);
    assert.equal(result.registers.value, 7);
    assert.equal(result.maxDepth, 2);
    assert.throws(() => compile({ operator: "/" }), /Unsupported AST/);
});
