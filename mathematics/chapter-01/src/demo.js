'use strict';

function prefixTrace(values) {
  let total = 0n;
  const trace = [total];
  for (const n of values) { total += n; trace.push(total); }
  return trace;
}
if (require.main === module) console.log(prefixTrace([5n, -2n, 4n]));
module.exports = { prefixTrace };
