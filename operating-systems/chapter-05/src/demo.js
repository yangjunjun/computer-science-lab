'use strict';

const before = Object.freeze({ source: 10, destination: 0 });
const after = Object.freeze({ source: 7, destination: 3 });

function runDirect(durableSteps) {
  if (!Number.isInteger(durableSteps) || durableSteps < 0 || durableSteps > 2) {
    throw new RangeError('invalid crash point');
  }
  return {
    source: durableSteps >= 1 ? after.source : before.source,
    destination: durableSteps >= 2 ? after.destination : before.destination,
  };
}

function runJournaled(durableSteps) {
  if (!Number.isInteger(durableSteps) || durableSteps < 0 || durableSteps > 5) {
    throw new RangeError('invalid crash point');
  }
  const disk = { home: { ...before }, log: null, committed: false };
  const steps = [
    () => { disk.log = { ...after }; }, // Log payload durable.
    () => { disk.committed = true; }, // Commit marker durable.
    () => { disk.home.source = after.source; },
    () => { disk.home.destination = after.destination; },
    () => { disk.log = null; disk.committed = false; }, // Safe after checkpoint.
  ];
  steps.slice(0, durableSteps).forEach(step => step());
  return disk;
}

function recover(disk) {
  // Redo writes after-images, not increments, so replay is idempotent.
  return disk.committed ? { ...disk.home, ...disk.log } : { ...disk.home };
}

if (require.main === module) {
  console.table(Array.from({ length: 6 }, (_, i) => {
    const disk = runJournaled(i);
    return { durableSteps: i, homeBeforeRecovery: disk.home.source + disk.home.destination, recovered: recover(disk).source + recover(disk).destination };
  }));
  console.log('direct write, crash after one durable write:', runDirect(1));
}

module.exports = { runDirect, runJournaled, recover, before, after };
