"use strict";

const rect = (x, y) => ({ tag: "rect", payload: [x, y] });
const polar = (r, theta) => ({ tag: "polar", payload: [r, theta] });

const operations = new Map();
function register(operation, tag, fn) {
    if (!operations.has(operation)) operations.set(operation, new Map());
    operations.get(operation).set(tag, fn);
}

function apply(operation, value) {
    const fn = operations.get(operation)?.get(value.tag);
    if (!fn) throw new TypeError(`no ${operation} for ${value.tag}`);
    return fn(...value.payload);
}

register("real", "rect", (x, _y) => x);
register("imag", "rect", (_x, y) => y);
register("magnitude", "rect", (x, y) => Math.hypot(x, y));
register("phase", "rect", (x, y) => Math.atan2(y, x));
register("real", "polar", (r, theta) => r * Math.cos(theta));
register("imag", "polar", (r, theta) => r * Math.sin(theta));
register("magnitude", "polar", (r, _theta) => r);
register("phase", "polar", (_r, theta) => theta);

module.exports = { rect, polar, register, apply };

if (require.main === module) {
    console.log("magnitude of 3 + 4i:", apply("magnitude", rect(3, 4)));
    console.log("imaginary part of 5∠atan2(4,3):", apply("imag", polar(5, Math.atan2(4, 3))));
}
