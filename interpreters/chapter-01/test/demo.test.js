'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { scan } = require('../src/demo.js');

test('numbers, names and keyword boundaries have distinct tokens', () => {
  const tokens = scan('let letter2 = 12.5;');
  assert.deepEqual(tokens.map(token => token.kind), ['let', 'name', '=', 'number', ';', 'EOF']);
  assert.deepEqual(tokens[3], { kind: 'number', lexeme: '12.5', value: 12.5, start: 14, end: 18 });
});

test('rejects unexpected characters at their input offset', () => {
  assert.throws(() => scan('x @ y'), /offset 2/);
});
