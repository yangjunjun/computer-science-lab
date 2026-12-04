"use strict";

const { pair, head, tail } = require("./2.1-data-abstraction");

const list = (...items) => items.reduceRight((rest, value) => pair(value, rest), null);

function foldRight(combine, seed, xs) {
    return xs === null ? seed : combine(head(xs), foldRight(combine, seed, tail(xs)));
}

const map = (fn, xs) => foldRight((x, rest) => pair(fn(x), rest), null, xs);
const filter = (test, xs) => foldRight((x, rest) => test(x) ? pair(x, rest) : rest, null, xs);

function toArray(xs) {
    const values = [];
    for (let current = xs; current !== null; current = tail(current)) values.push(head(current));
    return values;
}

// Trees here use arrays for branches and scalar values for leaves.
const leaves = tree => Array.isArray(tree) ? tree.flatMap(leaves) : [tree];

// A minimal picture language: a painter turns a frame into line segments.
const pointInFrame = ({ origin, xAxis, yAxis }, [u, v]) => [
    origin[0] + u * xAxis[0] + v * yAxis[0],
    origin[1] + u * xAxis[1] + v * yAxis[1],
];
const segmentPainter = segments => frame =>
    segments.map(([start, end]) => [pointInFrame(frame, start), pointInFrame(frame, end)]);

function beside(left, right) {
    return frame => {
        const halfXAxis = frame.xAxis.map(value => value / 2);
        const leftFrame = { ...frame, xAxis: halfXAxis };
        const rightFrame = { ...leftFrame, origin: pointInFrame(frame, [0.5, 0]) };
        return [...left(leftFrame), ...right(rightFrame)];
    };
}

module.exports = { list, foldRight, map, filter, toArray, leaves, pointInFrame, segmentPainter, beside };

if (require.main === module) {
    console.log("squared even numbers:", toArray(map(x => x * x, filter(x => x % 2 === 0, list(1, 2, 3, 4)))));
    const diagonal = segmentPainter([[[0, 0], [1, 1]]]);
    console.log("two diagonals:", beside(diagonal, diagonal)({ origin: [0, 0], xAxis: [100, 0], yAxis: [0, 50] }));
}
