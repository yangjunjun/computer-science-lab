'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { makeCounter } = require('../src/local-state');
const { createMachine, closureProgram, name } = require('../src/cse-machine');
const { makeQueue } = require('../src/mutable-queue');
const { makeSerializer, runIncrements } = require('../src/concurrency');
const { stream, integersFrom, mapStream, filterStream, take } = require('../src/streams');

test('local state is shared by aliases but separate across factory calls', () => {
  const a = makeCounter(5);
  const alias = a;
  const b = makeCounter(5);
  assert.equal(alias.increment(2), 7);
  assert.equal(a.read(), 7);
  assert.equal(b.read(), 5);
});

test('CSE application uses the saved environment and restores the caller', () => {
  const machine = createMachine(closureProgram);
  const steps = [];
  for (let trace = machine.step(); trace !== null; trace = machine.step()) steps.push(trace);
  assert.equal(machine.result(), 15);
  assert.deepEqual(machine.snapshot().environment, [{ id: 0, names: [] }]);
  const innerApply = steps.find(step => step.executed === 'apply'
    && step.environment[0].names.includes('y'));
  assert.deepEqual(innerApply.environment.map(frame => frame.names), [['y'], ['x'], []]);
  assert.throws(() => createMachine(name('missing')).step(), ReferenceError);
});

test('mutable queue preserves FIFO order and works after becoming empty', () => {
  const q = makeQueue();
  assert.throws(() => q.dequeue(), RangeError);
  q.enqueue(undefined);
  q.enqueue('second');
  assert.equal(q.dequeue(), undefined);
  assert.equal(q.dequeue(), 'second');
  assert.equal(q.isEmpty(), true);
  q.enqueue('fresh');
  assert.equal(q.dequeue(), 'fresh');
  assert.equal(q.isEmpty(), true);
});

test('serializing read/modify/write prevents a lost update', async () => {
  assert.equal(await runIncrements(false), 120);
  assert.equal(await runIncrements(true), 130);
});

test('a failed serialized task does not block the next one', async () => {
  const run = makeSerializer();
  const expected = new Error('failed');
  const rejected = run(() => { throw expected; });
  const next = run(() => 42);
  await assert.rejects(rejected, expected);
  assert.equal(await next, 42);
});

test('infinite pipelines are consumed through a finite prefix', () => {
  const odds = filterStream(x => x % 2 !== 0, integersFrom(1));
  assert.deepEqual(take(mapStream(x => x ** 2, odds), 4), [1, 9, 25, 49]);
  assert.deepEqual(take(stream(1, () => null), 5), [1]);
  assert.throws(() => take(odds, -1), RangeError);
});

test('a tail is delayed, forced at most once, and not forced by take(xs, 1)', () => {
  let computations = 0;
  const xs = stream('first', () => {
    computations++;
    return stream('second', () => null);
  });
  assert.deepEqual(take(xs, 1), ['first']);
  assert.equal(computations, 0);
  assert.equal(xs.tail(), xs.tail());
  assert.equal(computations, 1);
});
