'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { makeTranslator } = require('../src/demo');

const pages = [
  [0, { present: true, writable: false, pfn: 5 }],
  [1, { present: true, writable: true, pfn: 6 }],
  [2, { present: true, writable: true, pfn: 8 }],
];

test('translation keeps the page offset and a TLB hit still checks write permission', () => {
  const translate = makeTranslator(64, pages);
  assert.deepEqual(translate(10), { status: 'ok', vpn: 0, offset: 10, physical: 330, tlbHit: false });
  assert.deepEqual(translate(11, 'write'), { status: 'protection-fault', vpn: 0, offset: 11, tlbHit: true });
});

test('LRU eviction differs from a missing page', () => {
  const translate = makeTranslator(64, pages);
  translate(0);
  translate(64);
  translate(0);
  translate(128);
  assert.equal(translate(0).tlbHit, true);
  assert.equal(translate(64).tlbHit, false);
  assert.equal(translate(192).status, 'not-present');
});

test('zero-capacity TLB never hits but translation still works', () => {
  const translate = makeTranslator(64, pages, 0);
  assert.equal(translate(64).physical, 384);
  assert.equal(translate(64).tlbHit, false);
});
