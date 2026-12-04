'use strict';

const { createHash } = require('node:crypto');
const hash = s => createHash('sha256').update(s).digest().readUInt32BE();
function ring(nodes, replicas = 16) {
  const unique = [...new Set(nodes)].sort();
  if (!unique.length || !Number.isSafeInteger(replicas) || replicas < 1) throw new RangeError('invalid ring');
  const points = unique.flatMap(node => Array.from({ length: replicas }, (_, i) => ({
    node, at: hash(JSON.stringify([node, i]))
  }))).sort((a, b) => a.at - b.at);
  return key => {
    const at = hash(String(key));
    let lo = 0, hi = points.length;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (points[mid].at < at) lo = mid + 1;
      else hi = mid;
    }
    return points[lo % points.length].node;
  };
}
if (require.main === module) {
  const before = ring(['a','b','c']), after = ring(['a','b','c','d']);
  const keys = Array.from({ length: 300 }, (_, i) => 'k' + i);
  console.log('moved to d:', keys.filter(k => before(k) !== after(k)).length);
}
module.exports = { ring };
