'use strict';

// Newton's update averages two estimates, guess and x / guess.
function sqrtNewton(x, tolerance = 1e-12, maxSteps = 2048) {
  if (!Number.isFinite(x) || x < 0 ||
      !Number.isFinite(tolerance) || tolerance <= 0 ||
      !Number.isSafeInteger(maxSteps) || maxSteps < 1) {
    throw new RangeError('Expected finite x >= 0, positive tolerance and positive step limit');
  }
  if (x === 0) return 0;
  let guess = 1;
  for (let step = 0; step < maxSteps; step += 1) {
    // Separate the halves to avoid overflowing the addition.
    const next = guess / 2 + x / guess / 2;
    if (Math.abs(next - guess) <= tolerance * next) return next;
    guess = next;
  }
  throw new RangeError('Newton iteration did not converge within the step limit');
}

module.exports = { sqrtNewton };
if (require.main === module) console.log('sqrt(2) ≈', sqrtNewton(2));
