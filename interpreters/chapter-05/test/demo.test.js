'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { compile, execute } = require('../src/demo.js');
const { parse } = require('../../chapter-02/src/demo.js');
const { run: interpret } = require('../../chapter-03/src/demo.js');

test('stack operand order preserves subtraction and division', () => {
  for (const program of ['let n = 12; -(n - 2) / 5', '4 - 3 - 1', '1 + 2 * 3']) {
    assert.equal(execute(compile(parse(program))), interpret(program));
  }
});

test('VM reports underflow and compiler explicitly rejects calls', () => {
  assert.throws(() => execute([{ op: 'BINARY', argument: '-' }]), /Stack underflow/);
  assert.throws(() => compile(parse('(fn(x) x)(3)')), /arithmetic bytecode subset/);
});
