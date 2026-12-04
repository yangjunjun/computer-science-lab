'use strict';

function deliver(messages, { window = 3, dropData = [], dropAck = [], maxRounds = 100 } = {}) {
  if (!Number.isSafeInteger(window) || window < 1 ||
      !Number.isSafeInteger(maxRounds) || maxRounds < 1) throw new RangeError('invalid limits');
  const dataLosses = new Set(dropData);
  const ackLosses = new Set(dropAck);
  const received = new Map();
  const acknowledged = new Set();
  const output = [];
  const trace = [];
  let base = 0;
  let nextToDeliver = 0;

  for (let round = 1; base < messages.length && round <= maxRounds; round++) {
    // Freeze the sender's window at this round's start.
    const limit = Math.min(base + window, messages.length);
    for (let seq = base; seq < limit; seq++) {
      if (acknowledged.has(seq)) continue;
      const key = `${round}:${seq}`;
      if (dataLosses.has(key)) {
        trace.push({ round, seq, event: 'data lost' });
        continue;
      }
      const duplicate = seq < nextToDeliver || received.has(seq);
      if (!duplicate) received.set(seq, messages[seq]);
      trace.push({ round, seq, event: duplicate ? 'duplicate ignored' : 'received' });
      while (received.has(nextToDeliver)) {
        output.push(received.get(nextToDeliver));
        received.delete(nextToDeliver++);
      }
      if (ackLosses.has(key)) trace.push({ round, seq, event: 'ACK lost' });
      else {
        acknowledged.add(seq);
        trace.push({ round, seq, event: 'ACK received' });
      }
    }
    while (acknowledged.has(base)) {
      acknowledged.delete(base++);
    }
  }
  if (base < messages.length) throw new Error('retry limit reached');
  return { output, trace };
}

if (require.main === module) {
  const result = deliver(['A', 'B', 'C', 'D'], { dropData: ['1:0'], dropAck: ['1:1'] });
  console.table(result.trace);
  console.log('Delivered:', result.output);
}

module.exports = { deliver };
