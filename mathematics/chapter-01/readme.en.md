# 01 Loop Invariants and Induction

[简体中文](./readme.md) · [Topic index](../readme.en.md) · [Primary resource](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/)

## Core model

Split correctness into initialization, preservation, and termination. After k elements, the accumulator equals their mathematical sum; the transition to k+1 is the induction step.

## Run the lab

Read the [JavaScript source](./src/demo.js) and [tests](./test/demo.test.js). From this chapter:

```sh
node src/demo.js
node --test test/demo.test.js
```

The trace uses BigInt to avoid integer rounding. It can expose a concrete counterexample, but a finite test suite is not a proof for arbitrary lengths.

## Change one assumption

Change the initial value from 0n to 1n. Does initialization, preservation, or termination fail first? What if the specification becomes “sum plus one”?
