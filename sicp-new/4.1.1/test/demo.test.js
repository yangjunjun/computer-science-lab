'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { ast, frame, evaluate, runDemo } = require('../src/demo.js');

test('the called closure reads x from its definition environment, not the caller', () => {
  assert.equal(runDemo(), 12);
});

test('unselected conditional branches are not evaluated', () => {
  const trace = [];
  assert.equal(runDemo(false, event => trace.push(event)), 12);
  assert.ok(trace.includes('choose else'));
  assert.ok(!trace.includes('lookup missing'));
});

test('the selected ordinary call evaluates its argument before apply', () => {
  const trace = [];
  assert.throws(() => runDemo(true, event => trace.push(event)), /Unbound name: missing/);
  assert.deepEqual(trace, ['lookup run', 'apply closure: x', 'choose then', 'lookup f', 'lookup missing']);
});

test('an unused parameter still requires evaluation of its argument expression', () => {
  const program = ast.call(ast.lambda(['unused'], ast.literal(42)), ast.name('absent'));
  assert.throws(() => evaluate(program, frame()), ReferenceError);
});
