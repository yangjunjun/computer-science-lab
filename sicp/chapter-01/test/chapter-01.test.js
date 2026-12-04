'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { sqrtNewton } = require('../src/newton.js');
const { countChange, fastPower, gcd } = require('../src/processes.js');
const { sum, fixedPoint, averageDamp } = require('../src/higher-order.js');

test('Newton square root handles zero, small inputs, and invalid inputs', () => {
  assert.equal(sqrtNewton(0), 0);
  assert.ok(Math.abs(sqrtNewton(2) - Math.sqrt(2)) < 1e-12);
  const tiny = sqrtNewton(1e-200);
  assert.ok(Math.abs(tiny / 1e-100 - 1) < 1e-12);
  assert.throws(() => sqrtNewton(-1), RangeError);
});

test('tree recursion counts combinations, not permutations', () => {
  assert.equal(countChange(100), 292);
  assert.equal(countChange(4, [1, 2]), 3);
  assert.equal(countChange(0, []), 1);
  assert.throws(() => countChange(4, [1, 1]), RangeError);
});

test('fast exponentiation and Euclid preserve their invariants', () => {
  for (let n = 0; n <= 13; n += 1) assert.equal(fastPower(-3, n), (-3) ** n);
  assert.equal(gcd(-206, 40), 2);
  assert.equal(gcd(0, 0), 0);
});

test('higher-order functions abstract the iteration, not the domain', () => {
  assert.equal(sum((x) => x ** 3, 1, (x) => x + 1, 4), 100);
  assert.throws(() => sum((x) => x, 1, (x) => x, 4), RangeError);
  assert.throws(() => fixedPoint((x) => 2 / x, 1, 1e-12, 10), RangeError);
  assert.ok(Math.abs(fixedPoint(averageDamp((x) => 2 / x), 1) - Math.sqrt(2)) < 1e-12);
});
