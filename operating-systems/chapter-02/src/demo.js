'use strict';

function makeTranslator(pageSize, pages, cacheCapacity = 2) {
  if (!Number.isSafeInteger(pageSize) || pageSize < 1 || !Number.isInteger(Math.log2(pageSize))) {
    throw new RangeError('page size must be a positive power of two');
  }
  if (!Number.isSafeInteger(cacheCapacity) || cacheCapacity < 0) {
    throw new RangeError('cache capacity must be a nonnegative integer');
  }
  const table = new Map([...pages].map(([vpn, entry]) => [vpn, { ...entry }]));
  const cache = new Map();

  return function translate(address, access = 'read') {
    if (!Number.isSafeInteger(address) || address < 0) throw new RangeError('invalid address');
    if (!['read', 'write'].includes(access)) throw new RangeError('invalid access');
    const vpn = Math.floor(address / pageSize);
    const offset = address % pageSize;
    const tlbHit = cache.has(vpn);
    const entry = cache.get(vpn) ?? table.get(vpn);
    if (!entry?.present) return { status: 'not-present', vpn, offset, tlbHit };
    if (!tlbHit && cache.size === cacheCapacity) cache.delete(cache.keys().next().value);
    if (cacheCapacity > 0) {
      if (tlbHit) cache.delete(vpn);
      cache.set(vpn, entry);
    }
    if (access === 'write' && !entry.writable) {
      return { status: 'protection-fault', vpn, offset, tlbHit };
    }
    const physical = entry.pfn * pageSize + offset;
    if (!Number.isSafeInteger(physical) || !Number.isSafeInteger(entry.pfn) || entry.pfn < 0) {
      throw new RangeError('invalid physical frame');
    }
    return { status: 'ok', vpn, offset, physical, tlbHit };
  };
}

if (require.main === module) {
  const translate = makeTranslator(256, [
    [1, { present: true, writable: false, pfn: 7 }],
    [2, { present: true, writable: true, pfn: 3 }],
  ]);
  console.table([translate(270), translate(271, 'write'), translate(520), translate(1024)]);
}

module.exports = { makeTranslator };
