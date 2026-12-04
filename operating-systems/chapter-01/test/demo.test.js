'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { schedule, example } = require('../src/demo');

test('FIFO and RR change latency without changing makespan for a ready batch', () => {
  const fifo = schedule(example);
  const rr = schedule(example, 2);
  assert.deepEqual([...fifo.metrics.values()].map(m => m.response), [0, 8, 12]);
  assert.deepEqual([...rr.metrics.values()].map(m => m.response), [0, 2, 4]);
  assert.deepEqual([...rr.metrics.values()].map(m => m.turnaround), [14, 10, 6]);
  assert.equal(rr.elapsed, fifo.elapsed);
});

test('idle interval and a simultaneous arrival at the first slice boundary', () => {
  const jobs = [{ id: 'A', arrival: 3, burst: 3 }, { id: 'B', arrival: 5, burst: 1 }];
  assert.deepEqual(schedule(jobs, 2).timeline, [
    { id: 'A', start: 3, end: 5 }, { id: 'B', start: 5, end: 6 }, { id: 'A', start: 6, end: 7 },
  ]);
});

test('invalid quantum or duplicate names fail rather than losing metrics', () => {
  assert.throws(() => schedule(example, 0), RangeError);
  assert.throws(() => schedule([example[0], example[0]]), /unique/);
});
