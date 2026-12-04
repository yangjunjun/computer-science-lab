'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { ipv4, makeRouter } = require('../src/demo');

test('more specific routes beat broader routes and the default', () => {
  const lookup = makeRouter([
    { cidr: '0.0.0.0/0', nextHop: 'default' },
    { cidr: '192.0.2.0/24', nextHop: 'lab' },
    { cidr: '192.0.2.128/25', nextHop: 'west' },
    { cidr: '192.0.2.128/32', nextHop: 'host' },
  ]);
  assert.deepEqual(['192.0.2.128', '192.0.2.129', '192.0.2.127', '203.0.113.1'].map(ip => lookup(ip).nextHop),
    ['host', 'west', 'lab', 'default']);
});

test('no match is distinct from a default; invalid input is rejected', () => {
  assert.equal(makeRouter([])('255.255.255.255'), null);
  assert.equal(ipv4('255.255.255.255'), 2 ** 32 - 1);
  assert.throws(() => ipv4('1.2.3.256'), RangeError);
  assert.throws(() => makeRouter([{ cidr: '192.0.2.128/24', nextHop: 'lab' }]), /host bits/);
});
