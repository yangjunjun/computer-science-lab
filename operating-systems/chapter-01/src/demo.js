'use strict';

function schedule(jobs, quantum = Infinity) {
  if (quantum !== Infinity && (!Number.isSafeInteger(quantum) || quantum < 1)) {
    throw new RangeError('quantum must be a positive integer or Infinity');
  }
  if (new Set(jobs.map(job => job.id)).size !== jobs.length) {
    throw new Error('job IDs must be unique');
  }
  const pending = jobs.map(job => {
    if (![job.arrival, job.burst].every(Number.isSafeInteger)
      || job.arrival < 0 || job.burst < 1) throw new RangeError('invalid job');
    return { ...job, remaining: job.burst };
  }).sort((a, b) => a.arrival - b.arrival);
  const ready = [];
  const timeline = [];
  const metrics = new Map();
  let time = 0;
  let next = 0;
  function admit() {
    while (next < pending.length && pending[next].arrival <= time) ready.push(pending[next++]);
  }
  while (next < pending.length || ready.length > 0) {
    admit();
    if (ready.length === 0) {
      time = pending[next].arrival;
      admit();
    }
    const job = ready.shift();
    if (!metrics.has(job.id)) metrics.set(job.id, { response: time - job.arrival });
    const duration = Math.min(quantum, job.remaining);
    timeline.push({ id: job.id, start: time, end: time + duration });
    time += duration;
    job.remaining -= duration;
    admit(); // Arrivals at a slice boundary enter before the preempted job.
    if (job.remaining > 0) ready.push(job);
    else {
      const turnaround = time - job.arrival;
      Object.assign(metrics.get(job.id), { turnaround, waiting: turnaround - job.burst });
    }
  }
  return { timeline, metrics, elapsed: time };
}

const example = [
  { id: 'A', arrival: 0, burst: 8 },
  { id: 'B', arrival: 0, burst: 4 },
  { id: 'C', arrival: 0, burst: 2 },
];

if (require.main === module) {
  for (const [policy, quantum] of [['FIFO', Infinity], ['RR', 2]]) {
    const { timeline, metrics, elapsed } = schedule(example, quantum);
    console.log(policy, { timeline, metrics: Object.fromEntries(metrics), batchThroughput: 3 / elapsed });
  }
}

module.exports = { schedule, example };
