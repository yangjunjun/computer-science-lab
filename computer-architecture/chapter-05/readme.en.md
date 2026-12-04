# 05 Locality and Performance Models

[简体中文](readme.md) · [Demo](src/demo.js) · [Tests](test/demo.test.js)

**Equal amounts of work can cost different amounts of time.** In a row-major matrix with `C` columns, the address of element `(r,c)` is `(rC+c)` times the element size in bytes. Row-first traversal uses neighboring addresses; column-first traversal jumps by a whole row. Both are `O(RC)`, but their opportunities to reuse cached lines differ.

This demo uses the [previous chapter's cache](../chapter-04/readme.en.md) to compare orders on an 8×8 matrix. A 16-byte line holds four elements. With four direct-mapped sets, the row order misses 16 times and the column order misses 64 times. The model estimates total access cycles as `hits × hitCycles + misses × missCycles`, where a miss cost is the full cost for that access.

**Amdahl's law:** If fraction `f` of baseline time becomes `s` times faster, the speedup is `1/((1-f)+f/s)`. Doubling the speed of a part that took 40% of the original time gives only a 1.25× speedup overall. The fraction refers to baseline run time, not to the number of lines or operations.

```sh
node src/demo.js
node --test test/demo.test.js
```

The output is a model prediction, not a benchmark. Prefetching, multiple cache levels, instruction-level parallelism, and runtime optimization can change observed timings.

**Try it:** Increase the cache size until it can hold the whole matrix with no collisions. Predict the gap in cache misses before rerunning the trace, then explain why column-first scans do not always penalize the cache equally.
