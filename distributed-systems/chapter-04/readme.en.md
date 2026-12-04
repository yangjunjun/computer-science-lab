# 04 Consensus: Terms and Majority Elections

[简体中文](./readme.md) · [Topic index](../readme.en.md) · [Primary resource](https://dataintensive.net/)

## Core model

Election is only one part of consensus. With fixed membership, at most one candidate per voter per term, and strict majorities, two candidates cannot both win the same term. A leader from an older term may not yet know it has been replaced.

## Run the lab

Read the [JavaScript source](./src/demo.js) and [tests](./test/demo.test.js). From this chapter:

```sh
node src/demo.js
node --test test/demo.test.js
```

The ledger models only votes and the threshold. It omits Raft term propagation, log freshness, persistence, and commit rules. It makes no transport or fault-tolerance guarantees.

## Change one assumption

Split five nodes into groups of two and three. Can the smaller group elect a new leader in that term? Lower the threshold to two and construct conflicting outcomes.
