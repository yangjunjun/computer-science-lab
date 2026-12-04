"use strict";

// Controller instructions are plain arrays. A label resolves to the PC of
// the next instruction; labels themselves never consume a machine step.
function assemble(controller) {
    const code = [];
    const labels = new Map();
    for (const ins of controller) {
        if (ins[0] === "label") {
            if (labels.has(ins[1])) throw new Error(`Duplicate label: ${ins[1]}`);
            labels.set(ins[1], code.length);
        } else {
            code.push(ins);
        }
    }
    const kinds = new Set(["set", "op", "branch", "goto", "jump", "save", "restore", "halt"]);
    for (const [kind, ...args] of code) {
        if (!kinds.has(kind)) throw new Error(`Unknown instruction: ${kind}`);
        const target = kind === "goto" ? args[0] : kind === "branch" ? args[1] : undefined;
        if ((kind === "goto" || kind === "branch") && !labels.has(target)) {
            throw new Error(`Unknown label: ${target}`);
        }
    }
    return { code, labels };
}

// Values in the worked examples are numbers/booleans; trace snapshots are shallow.
function run(controller, initial = {}, operations = {}, { trace = false, maxSteps = 10000 } = {}) {
    if (!Number.isSafeInteger(maxSteps) || maxSteps < 1) {
        throw new RangeError("maxSteps must be a positive safe integer");
    }
    const { code, labels } = assemble(controller);
    const registers = new Map(Object.entries(initial));
    const stack = [];
    const history = [];
    let pc = 0;
    let steps = 0;
    let maxDepth = 0;
    function read(name) {
        if (!registers.has(name)) throw new Error(`Uninitialized register: ${name}`);
        return registers.get(name);
    }
    for (;;) {
        if (steps >= maxSteps) throw new Error("Step limit exceeded");
        if (!Number.isInteger(pc) || pc < 0 || pc >= code.length) {
            throw new Error(`Invalid program counter: ${pc}`);
        }
        const location = pc;
        const [kind, a, b, ...args] = code[pc++];
        switch (kind) {
            case "set":
                registers.set(a, b);
                break;
            case "op":
                if (!Object.hasOwn(operations, b) || typeof operations[b] !== "function") {
                    throw new Error(`Unknown operation: ${b}`);
                }
                registers.set(a, operations[b](...args.map(read)));
                break;
            case "branch":
                if (read(a)) pc = labels.get(b);
                break;
            case "goto":
                pc = labels.get(a);
                break;
            case "jump":
                if (!labels.has(read(a))) throw new Error(`Unknown label: ${read(a)}`);
                pc = labels.get(read(a));
                break;
            case "save":
                stack.push(read(a));
                maxDepth = Math.max(maxDepth, stack.length);
                break;
            case "restore":
                if (stack.length === 0) throw new Error("Stack underflow");
                registers.set(a, stack.pop());
                break;
            case "halt":
                break;
        }
        steps++;
        if (trace) {
            history.push({
                step: steps, pc: location, nextPc: kind === "halt" ? null : pc,
                instruction: code[location], registers: Object.fromEntries(registers),
                stackDepth: stack.length,
            });
        }
        if (kind === "halt") {
            return { registers: Object.fromEntries(registers), steps, maxDepth, history };
        }
    }
}

const arithmetic = {
    zero: x => x === 0,
    remainder: (a, b) => a % b,
    copy: x => x,
    subtract: (a, b) => a - b,
    add: (a, b) => a + b,
    multiply: (a, b) => a * b,
};

const gcdController = [
    ["label", "loop"],
    ["op", "finished", "zero", "b"],
    ["branch", "finished", "done"],
    ["op", "temp", "remainder", "a", "b"],
    ["op", "a", "copy", "b"],
    ["op", "b", "copy", "temp"],
    ["goto", "loop"],
    ["label", "done"],
    ["halt"],
];

function gcdMachine(a, b, options) {
    if (![a, b].every(x => Number.isSafeInteger(x) && x >= 0)) {
        throw new RangeError("Expected nonnegative safe integers");
    }
    return run(gcdController, { a, b }, arithmetic, options);
}

const factorialController = [
    ["label", "factorial"],
    ["op", "finished", "zero", "n"],
    ["branch", "finished", "base"],
    ["save", "continueAt"],
    ["save", "n"],
    ["op", "n", "subtract", "n", "one"],
    ["set", "continueAt", "afterCall"],
    ["goto", "factorial"],
    ["label", "afterCall"],
    ["restore", "n"],
    ["restore", "continueAt"],
    ["op", "value", "multiply", "n", "value"],
    ["jump", "continueAt"],
    ["label", "base"],
    ["set", "value", 1],
    ["jump", "continueAt"],
    ["label", "done"],
    ["halt"],
];

function factorialMachine(n, options) {
    if (!Number.isInteger(n) || n < 0 || n > 18) {
        throw new RangeError("Expected an integer between 0 and 18");
    }
    return run(factorialController, { n, one: 1, continueAt: "done" }, arithmetic, options);
}

if (require.main === module) {
    const gcd = gcdMachine(206, 40, { trace: true });
    console.table(gcd.history.map(row => ({
        step: row.step, pc: row.pc, instruction: row.instruction.join(" "),
        a: row.registers.a, b: row.registers.b, depth: row.stackDepth,
    })));
    console.log("gcd(206, 40):", gcd.registers.a, "steps:", gcd.steps);
    const factorial = factorialMachine(5);
    console.log("5!:", factorial.registers.value, "max stack depth:", factorial.maxDepth);
}

module.exports = { assemble, run, arithmetic, gcdMachine, factorialMachine };
