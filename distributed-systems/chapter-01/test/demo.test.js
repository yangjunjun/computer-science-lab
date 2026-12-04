'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const lab = require('../src/demo.js');

test('send precedes receive and subsequent local event', () => {
  const a = lab.clock(), b = lab.clock();
  a.local();
  const sent = a.send();
  assert.ok(sent < b.receive(sent));
  assert.equal(b.local(), 4);
});
test('receiving an old stamp never moves the receiver back', () => {
  const a = lab.clock();
  a.receive(8);
  assert.equal(a.receive(1), 10);
});
