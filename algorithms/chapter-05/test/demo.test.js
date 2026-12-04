'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { minCoins } = require('../src/demo.js');
test('beats largest-coin-first on noncanonical denominations', () => {
  assert.equal(minCoins(6, [1, 3, 4]), 2);
  assert.equal(minCoins(12, [1, 5, 7]), 2);
});
test('distinguishes impossible amounts, zero and invalid denominations', () => {
  assert.equal(minCoins(3, [2, 4]), null);
  assert.equal(minCoins(0, []), 0);
  assert.equal(minCoins(5, []), null);
  assert.throws(() => minCoins(5, [0, 1]), RangeError);
});
