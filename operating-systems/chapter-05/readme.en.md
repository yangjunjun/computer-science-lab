# 05. Crash Consistency, Journaling, and Recovery

[简体中文](./readme.md) · [OSTEP reading](https://pages.cs.wisc.edu/~remzi/OSTEP/file-journaling.pdf)

## Key ideas

- One logical update can span multiple durable writes. The sample transfer should preserve a total of 10; crashing after the first direct write leaves a total of 7.
- A redo journal makes the new values durable, then writes a durable commit marker, then updates the home locations. Only a durable checkpoint permits log cleanup. Recovery ignores uncommitted logs and replays committed ones.
- Writing absolute after-images rather than repeating arithmetic makes replay idempotent. The transfer models consistency; it does not imply filesystem journals turn arbitrary application writes into transactions.

## Model limits

One transaction; each model step is atomic and becomes durable in the specified order. No torn sectors, drive caches, barriers, checksums, concurrent transactions, or distinction between data and metadata journaling.

## Exercise

Move log cleanup before the second home update. Enumerate all crash points and assert which one violates the sum invariant. Explain why writing the commit marker before the payload is durable also invalidates recovery.

## Run

[Demo source](./src/demo.js) · [Tests](./test/demo.test.js)

From this chapter directory, with Node.js 20+ and no dependencies:

```sh
node src/demo.js
node --test
```
