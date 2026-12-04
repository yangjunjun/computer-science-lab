'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { MinHeap } = require('../src/demo.js');
test('extracts priorities in order, including equal values', () => {
  const h = new MinHeap();
  [3, -2, 8, 1, -2, 9, 0].forEach(value => h.push(value));
  assert.equal(h.peek(), -2);
  assert.deepEqual(Array.from({ length: 7 }, () => h.pop()), [-2, -2, 0, 1, 3, 8, 9]);
});
test('handles empty and singleton heaps, then accepts new insertions', () => {
  const h = new MinHeap();
  assert.equal(h.pop(), undefined);
  h.push(7);
  assert.equal(h.pop(), 7);
  h.push(4);
  h.push(6);
  h.push(2);
  assert.equal(h.pop(), 2);
  assert.equal(h.peek(), 4);
  assert.throws(() => h.push(NaN), TypeError);
});
