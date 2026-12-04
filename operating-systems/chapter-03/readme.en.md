# 03. Concurrency, Races, and Mutual Exclusion

[简体中文](./readme.md) · [OSTEP reading](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf)

## Key ideas

- An increment can read an old value and write back a new value as separate operations. If both threads read 0 before either writes, the final write still stores 1.
- Safety rules out bad outcomes; liveness asks whether progress eventually occurs. A mutex can protect a critical-section invariant, but it does not by itself guarantee fairness or freedom from deadlock.
- The demo enumerates six valid interleavings of two two-step threads. Four lose an update. Holding one shared mutex over the whole read–modify–write leaves only two complete schedules.

## Model limits

This is a small sequentially consistent state-space exploration, not JavaScript threads or a real lock. It does not model weak memory, condition variables, lock costs, or OS preemption. Its six schedules are not necessarily equally likely.

## Exercise

Protect only the writes with the mutex. Add a test proving that some legal trace still ends at 1, and identify the earlier read that the lock cannot repair.

## Run

[Demo source](./src/demo.js) · [Tests](./test/demo.test.js)

From this chapter directory, with Node.js 20+ and no dependencies:

```sh
node src/demo.js
node --test
```
