'use strict';

function makeSerializer() {
  let tail = Promise.resolve();
  return task => {
    const result = tail.then(() => task());
    // Keep the queue usable after a failure, but propagate it to this caller.
    tail = result.catch(() => {});
    return result;
  };
}

async function runIncrements(serialized) {
  let balance = 100;
  async function increment(amount) {
    const previous = balance;
    await Promise.resolve(); // Yield after reading but before writing.
    balance = previous + amount;
  }
  const run = serialized ? makeSerializer() : task => task();
  await Promise.all([run(() => increment(10)), run(() => increment(20))]);
  return balance;
}

if (require.main === module) {
  Promise.all([runIncrements(false), runIncrements(true)]).then(
    ([interleaved, serialized]) => console.log({ interleaved, serialized }),
  );
}

module.exports = { makeSerializer, runIncrements };
