'use strict';

function positivePosterior({ truePositive, falsePositive, falseNegative, trueNegative }) {
  const counts = [truePositive, falsePositive, falseNegative, trueNegative];
  if (!counts.every(n => Number.isSafeInteger(n) && n >= 0)) throw new RangeError('expected nonnegative counts');
  const allPositive = truePositive + falsePositive;
  if (!allPositive) return undefined;
  return truePositive / allPositive;
}
if (require.main === module) console.log(positivePosterior({ truePositive: 9, falsePositive: 99, falseNegative: 1, trueNegative: 891 }));
module.exports = { positivePosterior };
