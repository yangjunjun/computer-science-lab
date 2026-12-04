'use strict';

/** Each invocation creates a fresh binding, shared by the returned methods. */
function makeCounter(initial = 0) {
  let value = initial;
  return {
    read: () => value,
    increment(amount = 1) {
      value += amount;
      return value;
    },
  };
}

if (require.main === module) {
  const a = makeCounter(10);
  const alias = a;
  const b = makeCounter(10);
  alias.increment(3);
  console.log({ a: a.read(), alias: alias.read(), b: b.read() });
}

module.exports = { makeCounter };
