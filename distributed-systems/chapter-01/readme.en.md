# 01 Logical Clocks and Causal Order

[简体中文](./readme.md) · [Topic index](../readme.en.md) · [Primary resource](https://dataintensive.net/)

## Core model

Distributed processes do not share a global event order. Lamport clocks guarantee that if A happened before B, then L(A) < L(B), but not the converse. Increment locally, and on receive use max(local, message) + 1.

## Run the lab

Read the [JavaScript source](./src/demo.js) and [tests](./test/demo.test.js). From this chapter:

```sh
node src/demo.js
node --test test/demo.test.js
```

The caller orders events explicitly. The lab has no physical clock, transport scheduler, or retries. Scalar timestamps do not identify all concurrent events.

## Change one assumption

Construct two events with different timestamps but no message between their processes. Send a message. Which pair of events now becomes causally ordered?
