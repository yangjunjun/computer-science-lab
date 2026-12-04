'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { makeServer, makeRevalidatingClient } = require('../src/demo');

test('304 includes no new body; the client reuses what it cached', () => {
  const server = makeServer();
  const get = makeRevalidatingClient(server);
  server.put('/a', 'one');
  assert.deepEqual(get('/a'), { status: 200, body: 'one', reused: false });
  assert.deepEqual(server.get('/a', '"v1"'), { status: 304, etag: '"v1"' });
  assert.deepEqual(get('/a'), { status: 304, body: 'one', reused: true });
});

test('an update returns a full response; validators stay associated with their URL', () => {
  const server = makeServer();
  const get = makeRevalidatingClient(server);
  server.put('/a', 'one');
  server.put('/b', 'other');
  get('/a');
  server.put('/a', 'two');
  assert.deepEqual(get('/a'), { status: 200, body: 'two', reused: false });
  assert.deepEqual(get('/b'), { status: 200, body: 'other', reused: false });
  assert.deepEqual(get('/missing'), { status: 404, reused: false });
});
