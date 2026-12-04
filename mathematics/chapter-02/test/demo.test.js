'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const lab = require('../src/demo.js');

test('all prerequisites precede their dependents', () => {
  const edges = [['a', 'c'], ['b', 'c'], ['c', 'd']];
  const order = lab.topo(['d','a','c','b'], edges);
  assert.equal(order.length, 4);
  for (const [u, v] of edges) assert.ok(order.indexOf(u) < order.indexOf(v));
});
test('a directed cycle has no topological ordering', () => assert.throws(() => lab.topo([1, 2], [[1, 2], [2, 1]]), /cycle/));
