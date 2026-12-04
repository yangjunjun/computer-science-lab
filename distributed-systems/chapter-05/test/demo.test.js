'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const lab = require('../src/demo.js');

test('ring is independent of the input ordering', () => {
  assert.equal(lab.ring(['a','b','c'])('sample'), lab.ring(['c','a','b'])('sample'));
});
test('adding a node can only move existing keys to that node', () => {
  const old = lab.ring(['a','b','c']), next = lab.ring(['a','b','c','d']);
  const moved = Array.from({ length: 300 }, (_, i) => 'k' + i).filter(k => old(k) !== next(k));
  assert.ok(moved.length > 0 && moved.length < 300);
  assert.ok(moved.every(k => next(k) === 'd'));
});
