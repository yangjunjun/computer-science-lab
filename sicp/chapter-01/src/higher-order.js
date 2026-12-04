'use strict';

// Both endpoints are included; next must move forward over the domain.
function sum(term, start, next, end) {
  let total = 0;
  for (let x = start; x <= end;) {
    total += term(x);
    const incremented = next(x);
    if (!Number.isFinite(incremented) || incremented <= x) {
      throw new RangeError('next must advance to a finite value');
    }
    x = incremented;
  }
  return total;
}

function fixedPoint(f, initial, tolerance = 1e-12, maxSteps = 1000) {
  if (!Number.isFinite(initial) || !Number.isFinite(tolerance) || tolerance <= 0 ||
      !Number.isSafeInteger(maxSteps) || maxSteps < 1) {
    throw new RangeError('Expected finite initial value, positive tolerance and positive step limit');
  }
  let current = initial;
  for (let step = 0; step < maxSteps; step += 1) {
    const next = f(current);
    if (!Number.isFinite(next)) throw new RangeError('Iteration left the finite domain');
    if (Math.abs(next - current) <= tolerance * Math.max(1, Math.abs(next))) return next;
    current = next;
  }
  throw new RangeError('No convergence within the step limit');
}

const averageDamp = (f) => (x) => x / 2 + f(x) / 2;

module.exports = { sum, fixedPoint, averageDamp };
if (require.main === module) {
  console.log('Sum of cubes from 1 to 4:', sum((x) => x ** 3, 1, (x) => x + 1, 4));
  console.log('Fixed point of cos:', fixedPoint(Math.cos, 1));
  console.log('sqrt(2) with average damping:', fixedPoint(averageDamp((x) => 2 / x), 1));
}
