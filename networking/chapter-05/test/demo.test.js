'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { makeSwitch, BROADCAST } = require('../src/demo');

test('unknown destination floods; learning the source enables a selective reply', () => {
  const sw = makeSwitch([1, 2, 3]);
  assert.deepEqual(sw.receive(1, { source: 'A', destination: 'B' }), [2, 3]);
  assert.deepEqual(sw.receive(2, { source: 'B', destination: 'A' }), [1]);
  assert.deepEqual(sw.receive(1, { source: 'A', destination: 'B' }), [2]);
});

test('the newest source observation replaces the port; same-port traffic is filtered', () => {
  const sw = makeSwitch([1, 2, 3]);
  sw.receive(1, { source: 'A', destination: BROADCAST });
  sw.receive(3, { source: 'A', destination: BROADCAST });
  assert.equal(sw.learned().get('A'), 3);
  assert.deepEqual(sw.receive(3, { source: 'B', destination: 'A' }), []);
  assert.deepEqual(sw.receive(2, { source: 'C', destination: BROADCAST }), [1, 3]);
});
