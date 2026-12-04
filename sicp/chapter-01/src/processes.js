'use strict';

function countChange(amount, coins = [1, 5, 10, 25, 50]) {
  if (!Number.isSafeInteger(amount) || amount < 0 ||
      !coins.every((c) => Number.isSafeInteger(c) && c > 0) ||
      new Set(coins).size !== coins.length) {
    throw new RangeError('Use a nonnegative integer and distinct positive denominations');
  }
  // Either exclude the final denomination or use it once and keep it available.
  function ways(remaining, kinds) {
    if (remaining === 0) return 1;
    if (remaining < 0 || kinds === 0) return 0;
    return ways(remaining, kinds - 1) + ways(remaining - coins[kinds - 1], kinds);
  }
  return ways(amount, coins.length);
}

function fastPower(base, exponent) {
  if (!Number.isSafeInteger(exponent) || exponent < 0) {
    throw new RangeError('Exponent must be a nonnegative safe integer');
  }
  let result = 1;
  // Invariant: result * base ** exponent equals the original power in exact arithmetic.
  while (exponent > 0) {
    if (exponent % 2 === 1) result *= base;
    exponent = Math.floor(exponent / 2);
    if (exponent > 0) base *= base;
  }
  return result;
}

function gcd(a, b) {
  if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b)) {
    throw new RangeError('Inputs must be safe integers');
  }
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

module.exports = { countChange, fastPower, gcd };
if (require.main === module) {
  console.log('Ways to make 100:', countChange(100));
  console.log('3^13:', fastPower(3, 13));
  console.log('gcd(206, 40):', gcd(206, 40));
}
