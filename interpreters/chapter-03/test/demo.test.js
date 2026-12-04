'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { Environment, run } = require('../src/demo.js');

test('runs declarations in order and evaluates the final expression', () => {
  assert.equal(run('let a = 7; let b = a - 2; -b * 3'), -15);
  assert.throws(() => run('let a = b; let b = 2; a'), /Unknown name: b/);
});

test('a child can shadow a name without changing its enclosing frame', () => {
  const outer = new Environment();
  outer.define('a', 3);
  outer.define('b', 5);
  const inner = new Environment(outer);
  inner.define('a', 9);
  assert.deepEqual([inner.read('a'), inner.read('b'), outer.read('a')], [9, 5, 3]);
  assert.throws(() => run('1 / 0'), /Division by zero/);
});
