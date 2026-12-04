'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { mergeSort } = require('../src/demo.js');
test('orders duplicates and negatives without mutating input', () => {
  const items = [5, -3, 5, 0];
  assert.deepEqual(mergeSort(items), [-3, 0, 5, 5]);
  assert.deepEqual(items, [5, -3, 5, 0]);
  assert.deepEqual(mergeSort([]), []);
});
test('keeps comparator ties stable across the split', () => {
  const items = [{ key: 2, id: 'a' }, { key: 1, id: 'b' }, { key: 2, id: 'c' }];
  assert.deepEqual(mergeSort(items, (a, b) => a.key - b.key).map(x => x.id), ['b', 'a', 'c']);
});
