'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const lab = require('../src/demo.js');

test('every prefix is exact, including large integers', () => {
  const xs = [9007199254740993n, -2n, 1n];
  const trace = lab.prefixTrace(xs);
  xs.forEach((_, i) => assert.equal(trace[i + 1], xs.slice(0, i + 1).reduce((a, b) => a + b, 0n)));
});
test('empty input represents the base case', () => assert.deepEqual(lab.prefixTrace([]), [0n]));
