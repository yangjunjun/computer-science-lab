# 03 Consistency, Partitions, and Quorum Overlap

[简体中文](./readme.md) · [Topic index](../readme.en.md) · [Primary resource](https://dataintensive.net/)

## Core model

When a read consults R replicas and a write is acknowledged by W replicas, R+W>N guarantees overlap. This set property does not establish linearizability by itself; protocol design must still address versions, failed writes, membership changes, and concurrency.

## Run the lab

Read the [JavaScript source](./src/demo.js) and [tests](./test/demo.test.js). From this chapter:

```sh
node src/demo.js
node --test test/demo.test.js
```

The lab enumerates small sets to find disjoint counterexamples. Raising W or R can rule out success under more failure patterns. It sends no messages.

## Change one assumption

Compare R=2,W=3 with R=3,W=3 for N=5. If only two nodes are reachable, which reads or writes can meet their requirements?
