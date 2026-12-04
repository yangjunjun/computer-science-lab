'use strict';

function choose(n, k) {
  if (!Number.isSafeInteger(n) || n < 0 || !Number.isSafeInteger(k)) throw new RangeError('integer arguments required');
  if (k < 0 || k > n) return 0n;
  k = Math.min(k, n - k);
  const row = Array(k + 1).fill(0n);
  row[0] = 1n;
  for (let i = 1; i <= n; i++) for (let j = Math.min(i, k); j >= 1; j--) row[j] += row[j - 1];
  return row[k];
}
if (require.main === module) console.log('C(10, 3) =', choose(10, 3));
module.exports = { choose };
