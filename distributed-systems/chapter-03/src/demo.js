'use strict';

function combinations(nodes, size, start = 0, picked = []) {
  if (size === 0) return [picked];
  const result = [];
  for (let i = start; i <= nodes.length - size; i++) {
    result.push(...combinations(nodes, size - 1, i + 1, [...picked, nodes[i]]));
  }
  return result;
}
function disjointQuorums(n, r, w) {
  if (!Number.isInteger(n) || n < 1 || n > 10 ||
      ![r, w].every(x => Number.isInteger(x) && x >= 1 && x <= n)) throw new RangeError('invalid small quorum');
  const nodes = Array.from({ length: n }, (_, i) => i + 1);
  const writes = combinations(nodes, w);
  for (const read of combinations(nodes, r)) {
    const write = writes.find(ws => ws.every(node => !read.includes(node)));
    if (write) return { read, write };
  }
  return null;
}
if (require.main === module) console.log(disjointQuorums(5, 2, 3), disjointQuorums(5, 3, 3));
module.exports = { disjointQuorums };
