'use strict';

const mod = (n, m) => (n % m + m) % m;
function inverse(a, m) {
  if (m <= 1n) throw new RangeError('modulus must exceed 1');
  let [r, nextR] = [m, mod(a, m)];
  let [t, nextT] = [0n, 1n];
  while (nextR !== 0n) {
    const q = r / nextR;
    [r, nextR] = [nextR, r - q * nextR];
    [t, nextT] = [nextT, t - q * nextT];
  }
  return r === 1n ? mod(t, m) : null;
}
if (require.main === module) console.log('inverse of 3 mod 14:', inverse(3n, 14n));
module.exports = { mod, inverse };
