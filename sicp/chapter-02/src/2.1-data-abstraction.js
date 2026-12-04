"use strict";

// A pair needs two selectors. Its implementation need not be an array.
const pair = (first, second) => select => select(first, second);
const head = p => p((first, _second) => first);
const tail = p => p((_first, second) => second);

function gcd(a, b) {
    a = a < 0n ? -a : a;
    b = b < 0n ? -b : b;
    while (b !== 0n) [a, b] = [b, a % b];
    return a;
}

function makeRat(n, d) {
    if (typeof n !== "bigint" || typeof d !== "bigint") {
        throw new TypeError("Use BigInt numerators and denominators");
    }
    if (d === 0n) throw new RangeError("zero denominator");
    const divisor = gcd(n, d) * (d < 0n ? -1n : 1n);
    return pair(n / divisor, d / divisor);
}

const numer = head;
const denom = tail;
const addRat = (a, b) =>
    makeRat(numer(a) * denom(b) + numer(b) * denom(a), denom(a) * denom(b));
const formatRat = r => `${numer(r)}/${denom(r)}`;

function interval(lo, hi) {
    if (!Number.isFinite(lo) || !Number.isFinite(hi) || lo > hi) {
        throw new RangeError("expected finite bounds in ascending order");
    }
    return Object.freeze({ lo, hi });
}

const addInterval = (a, b) => interval(a.lo + b.lo, a.hi + b.hi);
function mulInterval(a, b) {
    const products = [a.lo * b.lo, a.lo * b.hi, a.hi * b.lo, a.hi * b.hi];
    return interval(Math.min(...products), Math.max(...products));
}

function divInterval(a, b) {
    if (b.lo <= 0 && b.hi >= 0) throw new RangeError("divisor interval contains zero");
    return mulInterval(a, interval(1 / b.hi, 1 / b.lo));
}

module.exports = { pair, head, tail, makeRat, numer, denom, addRat, formatRat,
    interval, addInterval, mulInterval, divInterval };

if (require.main === module) {
    console.log("1/3 + 1/6 =", formatRat(addRat(makeRat(1n, 3n), makeRat(1n, 6n))));
    console.log("[-2, 3] × [4, 5] =", mulInterval(interval(-2, 3), interval(4, 5)));
}
