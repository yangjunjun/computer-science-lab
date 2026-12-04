'use strict';

function topo(vertices, edges) {
  const out = new Map(vertices.map(v => [v, []]));
  const degree = new Map(vertices.map(v => [v, 0]));
  for (const [u, v] of edges) {
    if (!out.has(u) || !out.has(v)) throw new RangeError('unknown vertex');
    out.get(u).push(v);
    degree.set(v, degree.get(v) + 1);
  }
  const queue = [...degree].filter(([, d]) => d === 0).map(([v]) => v);
  for (let i = 0; i < queue.length; i++) {
    for (const v of out.get(queue[i])) {
      degree.set(v, degree.get(v) - 1);
      if (degree.get(v) === 0) queue.push(v);
    }
  }
  if (queue.length !== degree.size) throw new Error('cycle');
  return queue;
}
if (require.main === module) console.log(topo(['test', 'build', 'lint'], [['build', 'test'], ['lint', 'test']]));
module.exports = { topo };
