'use strict';

function minCoins(amount, coins) {
  // This teaching implementation caps allocation instead of exhausting memory.
  if (!Number.isSafeInteger(amount) || amount < 0 || amount > 1_000_000 ||
      !Array.isArray(coins) || !Array.from(coins).every(c => Number.isSafeInteger(c) && c > 0)) {
    throw new RangeError('Use amount 0..1000000 and positive integer denominations');
  }
  const dp = new Float64Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let value = 1; value <= amount; value += 1) {
    for (const coin of coins) {
      if (coin <= value) dp[value] = Math.min(dp[value], dp[value - coin] + 1);
    }
  }
  return Number.isFinite(dp[amount]) ? dp[amount] : null;
}
module.exports = { minCoins };
if (require.main === module) console.log('Minimum coins:', minCoins(6, [1, 3, 4]));
