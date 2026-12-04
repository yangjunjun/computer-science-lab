'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { selectIntervals } = require('../src/demo.js');
test('chooses two touching intervals instead of one early long interval', () => {
  const slots = [{ start: 3, end: 5 }, { start: 0, end: 8 }, { start: 1, end: 3 }];
  assert.deepEqual(selectIntervals(slots), [slots[2], slots[0]]);
  assert.equal(slots[0].start, 3);
});
test('handles empty input, ties and invalid intervals', () => {
  assert.deepEqual(selectIntervals([]), []);
  const a = { start: -3, end: 0 };
  const b = { start: -1, end: 0 };
  const c = { start: 0, end: 2 };
  assert.deepEqual(selectIntervals([b, c, a]), [a, c]);
  assert.throws(() => selectIntervals([{ start: 1, end: 1 }]), RangeError);
});
