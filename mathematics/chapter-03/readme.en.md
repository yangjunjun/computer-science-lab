# 03 Counting, Binomial Coefficients, and Recurrences

[简体中文](./readme.md) · [Topic index](../readme.en.md) · [Primary resource](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/)

## Core model

Distinguish permutations from combinations by asking whether different orders of the same chosen elements count separately. Split k-element subsets by whether they contain a designated element to derive Pascal’s recurrence.

## Run the lab

Read the [JavaScript source](./src/demo.js) and [tests](./test/demo.test.js). From this chapter:

```sh
node src/demo.js
node --test test/demo.test.js
```

The lab keeps one row and updates it backwards so it does not overwrite still-needed values. It returns a BigInt count, not the subsets themselves.

## Change one assumption

Change the inner loop to run forwards. Find the smallest counterexample and identify the reused term.
