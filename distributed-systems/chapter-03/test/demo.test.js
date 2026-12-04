'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const lab = require('../src/demo.js');

test('equality in R+W=N permits a disjoint read and write', () => {
  const { read, write } = lab.disjointQuorums(5, 2, 3);
  assert.equal(new Set([...read, ...write]).size, 5);
});
test('overlap threshold agrees with exhaustive enumeration for small n', () => {
  for (let n = 1; n <= 6; n++) for (let r = 1; r <= n; r++) for (let w = 1; w <= n; w++) {
    assert.equal(lab.disjointQuorums(n, r, w) === null, r + w > n);
  }
});
