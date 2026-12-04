'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const lab = require('../src/demo.js');

test('denominator is all positive observations, not all actual cases', () => {
  assert.equal(lab.positivePosterior({ truePositive: 9, falsePositive: 99, falseNegative: 1, trueNegative: 891 }), 1 / 12);
});
test('no positive observations means no conditional value', () => {
  assert.equal(lab.positivePosterior({ truePositive: 0, falsePositive: 0, falseNegative: 1, trueNegative: 99 }), undefined);
});
