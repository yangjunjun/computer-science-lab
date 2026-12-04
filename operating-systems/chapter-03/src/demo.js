'use strict';

function exploreIncrements(locked = false) {
  const traces = [];
  // Phase 0 = read, phase 1 = write, phase 2 = done.
  function visit(counter, phases, seen, owner, trace) {
    if (phases.every(phase => phase === 2)) {
      traces.push({ counter, trace });
      return;
    }
    for (let i = 0; i < phases.length; i++) {
      const phase = phases[i];
      if (phase === 2 || (locked && owner !== null && owner !== i)) continue;
      const label = i === 0 ? 'A' : 'B';
      const nextPhases = [...phases];
      nextPhases[i]++;
      if (phase === 0) {
        const nextSeen = [...seen];
        nextSeen[i] = counter;
        visit(counter, nextPhases, nextSeen, locked ? i : null, [...trace, label + ':read=' + counter]);
      } else {
        const value = seen[i] + 1;
        visit(value, nextPhases, seen, null, [...trace, label + ':write=' + value]);
      }
    }
  }
  visit(0, [0, 0], [null, null], null, []);
  return traces;
}

if (require.main === module) {
  for (const locked of [false, true]) {
    console.log(locked ? 'mutex around read+write' : 'unprotected');
    console.table(exploreIncrements(locked).map(({ counter, trace }) => ({
      counter, trace: trace.join(' → '),
    })));
  }
}

module.exports = { exploreIncrements };
