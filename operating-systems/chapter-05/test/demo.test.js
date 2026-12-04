'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { runDirect, runJournaled, recover, before, after } = require('../src/demo');

test('an interrupted direct update breaks the invariant', () => {
  assert.deepEqual(runDirect(0), before);
  const partial = runDirect(1);
  assert.equal(partial.source + partial.destination, 7);
  assert.deepEqual(runDirect(2), after);
});

test('pre-commit crashes keep the old state, and later crashes recover the complete update', () => {
  for (let n = 0; n <= 5; n++) {
    assert.deepEqual(recover(runJournaled(n)), n < 2 ? before : after);
  }
});

test('redo of absolute values is idempotent even after a partial home write', () => {
  const disk = runJournaled(3);
  const once = recover(disk);
  assert.deepEqual(recover({ ...disk, home: once }), once);
});
