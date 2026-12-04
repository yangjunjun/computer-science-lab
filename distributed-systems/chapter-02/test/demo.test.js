'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const lab = require('../src/demo.js');

test('a write acknowledged by the leader can be invisible on the follower', () => {
  const db = lab.replicatedStore();
  db.write('name', 'new');
  assert.equal(db.readLeader('name'), 'new');
  assert.equal(db.readFollower('name'), undefined);
});
test('incremental copies converge and never roll back an applied prefix', () => {
  const db = lab.replicatedStore();
  db.write('k', 1); db.write('k', 2);
  assert.equal(db.copy(1), 1);
  assert.equal(db.readFollower('k'), 1);
  assert.equal(db.copy(), 2);
  assert.equal(db.copy(1), 2);
  assert.equal(db.readFollower('k'), db.readLeader('k'));
});
