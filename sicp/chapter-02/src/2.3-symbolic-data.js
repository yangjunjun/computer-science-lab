"use strict";

function add(a, b) {
    if (a === 0) return b;
    if (b === 0) return a;
    return typeof a === "number" && typeof b === "number" ? a + b : ["+", a, b];
}

function mul(a, b) {
    if (a === 0 || b === 0) return 0;
    if (a === 1) return b;
    if (b === 1) return a;
    return typeof a === "number" && typeof b === "number" ? a * b : ["*", a, b];
}

function derivative(expr, variable) {
    if (typeof expr === "number") return 0;
    if (typeof expr === "string") return expr === variable ? 1 : 0;
    if (!Array.isArray(expr) || expr.length !== 3) throw new TypeError("invalid expression");
    const [op, a, b] = expr;
    if (op === "+") return add(derivative(a, variable), derivative(b, variable));
    if (op === "*") return add(mul(derivative(a, variable), b), mul(a, derivative(b, variable)));
    throw new TypeError(`unsupported operator: ${op}`);
}

// Intersection of sorted arrays of distinct numbers, in O(left.length + right.length).
function intersectSorted(left, right) {
    const result = [];
    let i = 0;
    let j = 0;
    while (i < left.length && j < right.length) {
        if (left[i] < right[j]) i++;
        else if (left[i] > right[j]) j++;
        else {
            result.push(left[i]);
            i++;
            j++;
        }
    }
    return result;
}

// The least-frequent nodes become siblings at each step. Sorting is
// deliberately simple here; a priority queue improves the build cost.
function buildHuffman(frequencies) {
    const nodes = Array.from(frequencies, ([symbol, weight]) => {
        if (!Number.isFinite(weight) || weight <= 0) throw new RangeError("invalid weight");
        return { symbol, weight };
    });
    if (nodes.length === 0) throw new RangeError("empty alphabet");
    while (nodes.length > 1) {
        nodes.sort((a, b) => a.weight - b.weight);
        const [left, right] = nodes.splice(0, 2);
        nodes.push({ left, right, weight: left.weight + right.weight });
    }
    return nodes[0];
}

const isLeaf = node => Object.hasOwn(node, "symbol");

function codesFor(tree) {
    const codes = new Map();
    function visit(node, prefix) {
        if (isLeaf(node)) codes.set(node.symbol, prefix || "0");
        else {
            visit(node.left, prefix + "0");
            visit(node.right, prefix + "1");
        }
    }
    visit(tree, "");
    return codes;
}

function encode(symbols, tree) {
    const codes = codesFor(tree);
    return Array.from(symbols, symbol => {
        if (!codes.has(symbol)) throw new RangeError("unknown symbol");
        return codes.get(symbol);
    }).join("");
}

function decode(bits, tree) {
    const output = [];
    let node = tree;
    for (const bit of bits) {
        if (bit !== "0" && bit !== "1") throw new RangeError("invalid bit");
        if (isLeaf(tree)) {
            if (bit !== "0") throw new RangeError("invalid bit for single-symbol alphabet");
            output.push(tree.symbol);
            continue;
        }
        node = bit === "0" ? node.left : node.right;
        if (isLeaf(node)) {
            output.push(node.symbol);
            node = tree;
        }
    }
    if (node !== tree) throw new RangeError("incomplete codeword");
    return output;
}

module.exports = { derivative, intersectSorted, buildHuffman, codesFor, encode, decode };

if (require.main === module) {
    console.log("d/dx [x × (x + 3)] =", JSON.stringify(derivative(["*", "x", ["+", "x", 3]], "x")));
    const tree = buildHuffman(new Map([["A", 4], ["B", 2], ["C", 1]]));
    console.log("Huffman round trip:", decode(encode("ABACA", tree), tree).join(""));
    console.log("sorted set intersection:", intersectSorted([1, 3, 5, 7], [2, 3, 7, 8]));
}
