# Chapter 4: Greedy Algorithms and Correctness

[中文](./readme.md) · [Skiena’s algorithms course](https://www3.cs.stonybrook.edu/~skiena/373/)

**Greedy algorithms need proof that a local choice is safe to commit.** For half-open intervals [start, end), maximize the number of non-overlapping intervals. Pick the earliest finisher. Replace the first interval of any optimal schedule with it: the replacement finishes no later, so the rest still fits. Repeat the exchange argument on the remaining problem.

**Changing the objective can invalidate the proof.** For maximum total weight, the first replacement might discard a more valuable interval. Earliest start and shortest duration are also not automatically optimal for maximum count. A sort followed by one scan gives O(n log n) time in the usual comparison sorting model. Intervals that touch at an endpoint are compatible.

## Example: Interval scheduling

From this chapter directory, run with Node.js 20 or later and no dependencies. See the [source](./src/demo.js) and [tests](./test/demo.test.js).

```sh
node src/demo.js
node --test test/demo.test.js
```

Expected output (ignoring formatting differences): `[{ start: 1, end: 3 }, { start: 3, end: 5 }]`.

**Try it:** Construct a counterexample to earliest-start selection. Then assign weights to the same intervals so earliest-finish does not maximize total value.
