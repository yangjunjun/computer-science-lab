# Chapter 3: Modularity, Objects, and State

[简体中文](./readme.md) · [SICP JS chapter](https://sourceacademy.org/sicpjs/3)

**How should we organize a program that models change over time?** An object can keep its changing state local. A stream can represent successive values explicitly, while letting the consumer compute them on demand.

## Reading map

| Textbook | Main ideas | Local example |
| --- | --- | --- |
| [3.1 Assignment and local state](https://sourceacademy.org/sicpjs/3.1) | 3.1.1 Closures retain local bindings; 3.1.2 state and its operations can live in one module; 3.1.3 mutation makes call order and object identity observable | [Counter and aliases](./src/local-state.js) |
| [3.2 The environment model](https://sourceacademy.org/sicpjs/3.2) | 3.2.1–3.2.2 Lookup follows linked frames and calls create parameter frames; 3.2.3 frames hold state; 3.2.4 creating and initializing a binding are separate steps; 3.2.5 the CSE machine breaks evaluation into individual transitions | [CSE closure trace](./src/cse-machine.js) |
| [3.3 Modeling with mutable data](https://sourceacademy.org/sicpjs/3.3) | 3.3.1 Aliases can observe mutations to shared structures; 3.3.2 queues maintain front and rear pointers; 3.3.3 tables associate keys and values; 3.3.4 digital circuits propagate scheduled events; 3.3.5 constraints propagate in whichever direction the known values support | [Mutable linked queue](./src/mutable-queue.js) |
| [3.4 Concurrency and time](https://sourceacademy.org/sicpjs/3.4) | 3.4.1 Interleavings can break invariants; 3.4.2 a serializer protects a critical section, but acquiring multiple resources raises questions such as deadlocks and lock ordering | [Lost-update demonstration](./src/concurrency.js) |
| [3.5 Streams](https://sourceacademy.org/sicpjs/3.5) | 3.5.1 Delay the tail; 3.5.2 request finite prefixes of infinite sequences; 3.5.3 compose stream transformations like signal processors; 3.5.4 delayed evaluation can support feedback; 3.5.5 objects and streams make different dependencies explicit | [On-demand infinite sequences](./src/streams.js) |

## Three questions to trace yourself

1. **When are two counters the same counter?** After `alias.increment(3)`, both `a` and `alias` read 13. They refer to the same object. A separate counter `b` still reads 10. Substitution helps explain pure functions, but replacing a mutable binding with one fixed value loses its behavior across calls.
2. **Why is the closure's `x` not 99?** Inspect the `apply` step for `add10(5)`. The machine creates a frame for `y` and links it to the closure's saved defining frame, where `x = 10`. The caller's `x = 99` is not on that lookup path. Each output line shows `control` (pending work, next item first), `stash` (intermediate results), and `environment` (frames from the current one to the global one). The tracer uses a handwritten AST and handles literals, names, one-argument functions, calls, and addition. It is not a JavaScript parser and does not implement declarations or return statements.
3. **How can one thread lose an update?** Both async tasks read 100 before either writes; the tasks then write 110 and 120. The interleaved run ends at 120 instead of 130. The serializer must cover the entire read–modify–write, not just the write. This serializer is local to one process and cannot replace database transactions or coordinate different processes.

The queue invariant is: both pointers are `null` when empty, and the rear node has no successor when nonempty. Remove the assignment that clears the rear pointer after the last dequeue, then rerun the tests. A stream computes its tail on the first `tail()` call and reuses the result. Observing just the first item should not compute the second. The stream head is eager in this example, and filtering an infinite stream never terminates if there is no matching item ahead.

## Run locally

From this chapter directory (Node.js 20+, no dependencies):

```sh
node src/local-state.js
node src/cse-machine.js
node src/mutable-queue.js
node src/concurrency.js
node src/streams.js
node --test
```

These are companion experiments, not complete textbook implementations. Predict the results first, then check them against the output and tests.
