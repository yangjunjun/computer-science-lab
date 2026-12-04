'use strict';

// Only successfully computed values are cached; an exception leaves the thunk retryable.
function delay(computation) {
  let forced = false;
  let value;
  return () => {
    if (!forced) {
      value = computation();
      forced = true;
    }
    return value;
  };
}

function chooseLazy(test, consequent, alternate) {
  return test ? consequent() : alternate();
}

function* pairsMatching(xs, ys, predicate) {
  for (const x of xs) {
    for (const y of ys) {
      if (predicate(x, y)) yield [x, y];
    }
  }
}

function* twoHopPaths(edges) {
  for (const [start, middle] of edges) {
    for (const [source, end] of edges) {
      if (source === middle) yield { start, middle, end };
    }
  }
}

if (require.main === module) {
  let calls = 0;
  const left = delay(() => { calls++; return 42; });
  const never = delay(() => { throw new Error('Not selected'); });
  console.log(chooseLazy(true, left, never), left(), calls); // 42 42 1
  console.log([...pairsMatching([1, 2, 3], [1, 2, 3], (x, y) => x < y && x + y === 4)]);
  console.log([...twoHopPaths([['A', 'B'], ['B', 'C'], ['B', 'D']])]);
}

module.exports = { delay, chooseLazy, pairsMatching, twoHopPaths };
