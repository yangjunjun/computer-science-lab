'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { parse } = require('../src/demo.js');

test('multiplication binds tighter and subtraction groups left', () => {
  const ast = parse('9 - 4 - 2 * 2').result;
  assert.equal(ast.op, '-');
  assert.equal(ast.left.op, '-');
  assert.equal(ast.right.op, '*');
});

test('function applications can chain; invalid trailing input is rejected', () => {
  const ast = parse('(fn(x) fn(y) x + y)(1)(2)').result;
  assert.equal(ast.type, 'Call');
  assert.equal(ast.callee.type, 'Call');
  assert.equal(ast.callee.callee.body.type, 'Function');
  assert.throws(() => parse('1 2'), /Expected EOF/);
});
