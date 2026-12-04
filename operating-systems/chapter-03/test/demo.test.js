'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { exploreIncrements } = require('../src/demo');

test('four of six legal unprotected traces lose an update', () => {
  const traces = exploreIncrements(false);
  assert.equal(traces.length, 6);
  assert.equal(traces.filter(t => t.counter === 1).length, 4);
});

test('the two serial mutex traces both preserve the increment invariant', () => {
  const traces = exploreIncrements(true);
  assert.deepEqual(traces.map(t => t.counter), [2, 2]);
  assert.deepEqual(traces[0].trace, ['A:read=0', 'A:write=1', 'B:read=1', 'B:write=2']);
});
