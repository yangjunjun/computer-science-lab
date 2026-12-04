'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { run, sample } = require('../src/demo.js');

test('escaping closure uses the definition frame rather than a caller frame', () => {
  assert.equal(run(sample), 17);
});

test('different calls capture distinct bindings, and bad calls are rejected', () => {
  assert.equal(run('let make = fn(x) fn(y) x + y; let a = make(1); let b = make(10); a(0) + b(0)'), 11);
  assert.throws(() => run('(fn(x) x)()'), /Wrong arity/);
  assert.throws(() => run('1()'), /Not callable/);
});
