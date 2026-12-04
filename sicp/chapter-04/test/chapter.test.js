'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { ast, Environment, globalEnvironment, evaluate, apply } = require('../src/evaluator.js');
const { delay, chooseLazy, pairsMatching, twoHopPaths } = require('../src/evaluation-strategies.js');
const { literal, name, lambda, call, conditional } = ast;

test('a returned closure sees its definition environment, not its caller', () => {
  const globals = globalEnvironment();
  const makeAdder = lambda(['x'], lambda(['y'], call(name('+'), name('x'), name('y'))));
  const add10 = evaluate(call(makeAdder, literal(10)), globals);
  const caller = new Environment(globals, [['x', 100], ['f', add10]]);
  assert.equal(evaluate(call(name('f'), literal(7)), caller), 17);
});

test('applications are eager, but a conditional evaluates only one branch', () => {
  const env = globalEnvironment();
  assert.throws(() => evaluate(call(lambda(['x'], literal(42)), name('missing')), env), ReferenceError);
  assert.equal(evaluate(conditional(literal(true), literal(42), name('missing')), env), 42);
  assert.throws(() => evaluate(conditional(literal(1), literal(42), literal(0)), env), TypeError);
});

test('a closure rejects wrong arity', () => {
  const identity = evaluate(lambda(['x'], name('x')), globalEnvironment());
  assert.throws(() => apply(identity, []), /Wrong arity/);
});

test('only the selected thunk is forced, and its result is cached', () => {
  let calls = 0;
  const yes = delay(() => { calls++; return undefined; });
  const no = delay(() => { throw new Error('Unchosen'); });
  assert.equal(chooseLazy(true, yes, no), undefined);
  assert.equal(chooseLazy(true, yes, no), undefined);
  assert.equal(calls, 1);
});

test('search suspends after yielding each valid solution', () => {
  const search = pairsMatching([1, 2, 3], [1, 2, 3], (x, y) => x + y === 4);
  assert.deepEqual(search.next(), { value: [1, 3], done: false });
  assert.deepEqual([...search], [[2, 2], [3, 1]]);
});

test('a two-hop relation joins facts on the shared middle term', () => {
  assert.deepEqual([...twoHopPaths([['A', 'B'], ['B', 'C'], ['B', 'D']])], [
    { start: 'A', middle: 'B', end: 'C' },
    { start: 'A', middle: 'B', end: 'D' },
  ]);
});
