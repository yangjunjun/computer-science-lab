'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const lab = require('../src/demo.js');

test('inverse multiplies to one, including for a negative representative', () => {
  const x = lab.inverse(-3n, 14n);
  assert.equal(lab.mod(-3n * x, 14n), 1n);
});
test('non-coprime numbers have no inverse', () => assert.equal(lab.inverse(6n, 14n), null));
