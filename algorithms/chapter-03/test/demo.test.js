'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { shortestPath } = require('../src/demo.js');
test('finds minimum hop count even when a longer branch appears first', () => {
  const graph = new Map([['A', ['B', 'C']], ['B', ['D']], ['D', ['E', 'A']], ['C', ['E']]]);
  assert.deepEqual(shortestPath(graph, 'A', 'E'), ['A', 'C', 'E']);
});
test('respects direction and terminates on cycles with unreachable targets', () => {
  const graph = new Map([['A', ['B']], ['B', ['A', 'C']]]);
  assert.equal(shortestPath(graph, 'C', 'A'), null);
  assert.equal(shortestPath(graph, 'A', 'D'), null);
  assert.deepEqual(shortestPath(graph, 'C', 'C'), ['C']);
});
