"use strict";

function run(code, { memory = [0, 0, 0, 0], maxSteps = 100 } = {}) {
    const registers = { a: 0, b: 0 };
    const cells = [...memory];
    const trace = [];
    let pc = 0;
    let zero = false;
    function reg(name) {
        if (!Object.hasOwn(registers, name)) throw new Error(`Unknown register: ${name}`);
        return registers[name];
    }
    function address(index) {
        if (!Number.isInteger(index) || index < 0 || index >= cells.length) throw new RangeError(`Bad address: ${index}`);
        return index;
    }
    for (let step = 0; step < maxSteps; step++) {
        if (!Number.isInteger(pc) || pc < 0 || pc >= code.length) throw new RangeError(`Bad PC: ${pc}`);
        const at = pc++;
        const [op, a, b] = code[at];
        switch (op) {
            case "set": reg(a); registers[a] = b; break;
            case "load": reg(a); registers[a] = cells[address(b)]; break;
            case "store": cells[address(b)] = reg(a); break;
            case "add": registers[a] = reg(a) + reg(b); break;
            case "decrement": registers[a] = reg(a) - 1; break;
            case "test": zero = reg(a) === 0; break;
            case "jump-nonzero": if (!zero) pc = a; break;
            case "halt": break;
            default: throw new Error(`Unknown instruction: ${op}`);
        }
        trace.push({ pc: at, op, a: registers.a, b: registers.b, zero });
        if (op === "halt") return { registers, memory: cells, trace };
    }
    throw new Error("Step limit exceeded");
}

const sumProgram = [
    ["load", "a", 0], ["test", "a"], ["jump-nonzero", 5], ["store", "b", 1], ["halt"],
    ["add", "b", "a"], ["decrement", "a"], ["test", "a"], ["jump-nonzero", 5],
    ["store", "b", 1], ["halt"],
];
if (require.main === module) {
    const result = run(sumProgram, { memory: [4, 0] });
    console.table(result.trace);
    console.log("Memory after summing 1 through 4:", result.memory);
}
module.exports = { run, sumProgram };
