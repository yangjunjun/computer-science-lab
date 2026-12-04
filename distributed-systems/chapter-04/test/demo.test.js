'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const lab = require('../src/demo.js');

test('two votes are insufficient for five members', () => {
  const e = lab.election(['a', 'b', 'c', 'd', 'e']);
  e.vote(1, 'a', 'a'); e.vote(1, 'b', 'a');
  assert.equal(e.winner(1), null);
  e.vote(1, 'c', 'a');
  assert.equal(e.winner(1), 'a');
});
test('a voter cannot switch candidates within a term but can vote in another', () => {
  const e = lab.election(['a','b','c']);
  assert.ok(e.vote(1, 'a', 'a'));
  assert.equal(e.vote(1, 'a', 'b'), false);
  assert.ok(e.vote(2, 'a', 'b'));
});
