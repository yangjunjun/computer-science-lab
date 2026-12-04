'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const lab = require('../src/demo.js');

test('boundary values and symmetry', () => {
  assert.equal(lab.choose(7, 0), 1n);
  assert.equal(lab.choose(7, 8), 0n);
  assert.equal(lab.choose(7, 3), lab.choose(7, 4));
});
test('exact counting above Number.MAX_SAFE_INTEGER', () => assert.equal(lab.choose(80, 40), 107507208733336176461620n));
