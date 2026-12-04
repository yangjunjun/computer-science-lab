"use strict";

const { run, arithmetic } = require("./machine");

// Arithmetic AST: a number, or { operator, left, right } where the children
// are also ASTs. Emit code from left to right into a fixed register set.
function compile(ast) {
    const code = [];
    const names = new Map([["+", "add"], ["-", "subtract"], ["*", "multiply"]]);
    function emit(node) {
        if (Number.isFinite(node)) {
            code.push(["set", "value", node]);
            return;
        }
        if (!node || !names.has(node.operator)) throw new TypeError("Unsupported AST node");
        emit(node.left);
        code.push(["save", "value"]);
        emit(node.right);
        code.push(["restore", "left"]);
        code.push(["op", "value", names.get(node.operator), "left", "value"]);
    }
    emit(ast);
    return [...code, ["halt"]];
}

if (require.main === module) {
    const ast = { operator: "-", left: 10, right: { operator: "*", left: 2, right: 3 } };
    const instructions = compile(ast);
    console.log(JSON.stringify(instructions, null, 2));
    const result = run(instructions, {}, arithmetic);
    console.log("10 - 2 * 3 =", result.registers.value, "max stack depth:", result.maxDepth);
}

module.exports = { compile };
