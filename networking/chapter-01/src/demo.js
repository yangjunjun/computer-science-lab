'use strict';

// Times are seconds, rates are bits/second, and sizes are bits.
function transmit(packets, links) {
  if (links.length === 0) throw new RangeError('at least one link is required');
  for (const { rate, propagation } of links) {
    if (!Number.isFinite(rate) || rate <= 0 || !Number.isFinite(propagation) || propagation < 0) {
      throw new RangeError('invalid link');
    }
  }

  const availableAt = links.map(() => 0);
  let previousAt = 0;
  return packets.map(({ bits, at = 0 }) => {
    if (!Number.isFinite(at) || at < previousAt || !Number.isFinite(bits) || bits <= 0) {
      throw new RangeError('packets require positive size and nondecreasing release times');
    }
    previousAt = at;
    let ready = at;
    const hops = links.map(({ rate, propagation }, hop) => {
      const start = Math.max(ready, availableAt[hop]);
      const queued = start - ready;
      const serialized = bits / rate;
      const finish = start + serialized;
      availableAt[hop] = finish;
      ready = finish + propagation;
      return { start, queued, serialized, propagation, arrived: ready };
    });
    return { arrived: ready, delay: ready - at, hops };
  });
}

if (require.main === module) {
  const packets = Array.from({ length: 4 }, () => ({ bits: 1000 }));
  const links = [{ rate: 1000, propagation: 0.25 }, { rate: 2000, propagation: 0.25 }];
  console.table(transmit(packets, links).map(({ arrived, delay }) => ({ arrived, delay })));
}

module.exports = { transmit };
