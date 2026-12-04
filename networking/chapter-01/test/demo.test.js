'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { transmit } = require('../src/demo');

test('first packet waits for serialization and propagation at every hop', () => {
  const [packet] = transmit([{ bits: 1000 }], [{ rate: 1000, propagation: 0.25 }, { rate: 2000, propagation: 0.25 }]);
  assert.equal(packet.delay, 2);
  assert.deepEqual(packet.hops.map(hop => hop.queued), [0, 0]);
});

test('a slower second link queues the next packet', () => {
  const packets = transmit([{ bits: 1000 }, { bits: 1000 }], [{ rate: 2000, propagation: 0 }, { rate: 1000, propagation: 0 }]);
  assert.equal(packets[1].hops[1].queued, 0.5);
  assert.deepEqual(packets.map(p => p.arrived), [1.5, 2.5]);
});

test('a link can serialize the next packet while the previous one propagates', () => {
  const packets = transmit([{ bits: 1000 }, { bits: 1000 }], [{ rate: 1000, propagation: 5 }]);
  assert.deepEqual(packets.map(p => p.arrived), [6, 7]);
});
