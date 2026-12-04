"use strict";

const { makeRat, addRat, numer, denom, formatRat } = require("./2.1-data-abstraction");

function integer(value) {
    if (typeof value !== "bigint") throw new TypeError("integer values must be BigInt");
    return { tag: "integer", value };
}

const rational = (n, d) => ({ tag: "rational", value: makeRat(n, d) });
const methods = new Map();
const key = (operation, ...types) => JSON.stringify([operation, ...types]);

methods.set(key("add", "integer", "integer"), (a, b) => integer(a + b));
methods.set(key("add", "rational", "rational"), (a, b) => ({ tag: "rational", value: addRat(a, b) }));

function applyGeneric(operation, left, right) {
    const method = methods.get(key(operation, left.tag, right.tag));
    if (method) return method(left.value, right.value);
    if (left.tag === "integer" && right.tag === "rational") {
        return applyGeneric(operation, rational(left.value, 1n), right);
    }
    if (left.tag === "rational" && right.tag === "integer") {
        return applyGeneric(operation, left, rational(right.value, 1n));
    }
    throw new TypeError(`no ${operation} for (${left.tag}, ${right.tag})`);
}

const add = (a, b) => applyGeneric("add", a, b);
const isZero = value => value.tag === "integer" ? value.value === 0n : numer(value.value) === 0n;
const format = value => value.tag === "integer" ? String(value.value) :
    denom(value.value) === 1n ? String(numer(value.value)) : formatRat(value.value);

// Sparse univariate polynomial: Map<degree, taggedCoefficient>.
function addPolynomials(left, right) {
    const result = new Map(left);
    for (const [degree, coefficient] of right) {
        result.set(degree, result.has(degree) ? add(result.get(degree), coefficient) : coefficient);
    }
    for (const [degree, coefficient] of result) if (isZero(coefficient)) result.delete(degree);
    return result;
}

module.exports = { integer, rational, applyGeneric, add, format, addPolynomials };

if (require.main === module) {
    console.log("2 + 1/3 =", format(add(integer(2n), rational(1n, 3n))));
    const p = new Map([[2, integer(1n)], [0, rational(1n, 3n)]]);
    const q = new Map([[2, integer(-1n)], [1, integer(2n)]]);
    console.log("polynomial coefficients after adding:", Array.from(addPolynomials(p, q), ([degree, c]) => [degree, format(c)]));
}
