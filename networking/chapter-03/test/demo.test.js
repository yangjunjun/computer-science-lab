'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { deliver } = require('../src/demo');

test('later packets buffer behind a gap, then arrive in order', () => {
  const { output, trace } = deliver(['A', 'B', 'C', 'D'], { dropData: ['1:0'] });
  assert.deepEqual(output, ['A', 'B', 'C', 'D']);
  assert.deepEqual(trace.filter(row => row.round === 2).map(row => row.seq), [0, 0]);
  assert.equal(trace.find(row => row.seq === 3).round, 3);
});

test('lost acknowledgement causes retransmission but not duplicate delivery', () => {
  const { output, trace } = deliver(['A', 'B'], { dropAck: ['1:0'] });
  assert.deepEqual(output, ['A', 'B']);
  assert.ok(trace.some(row => row.event === 'duplicate ignored'));
});

test('permanent loss in the allotted rounds fails explicitly', () => {
  assert.throws(() => deliver(['A'], { dropData: ['1:0', '2:0'], maxRounds: 2 }), /retry limit/);
});
