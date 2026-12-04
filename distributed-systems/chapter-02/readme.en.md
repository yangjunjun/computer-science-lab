# 02 Leader–Follower Replication and Log Prefixes

[简体中文](./readme.md) · [Topic index](../readme.en.md) · [Primary resource](https://dataintensive.net/)

## Core model

The leader appends writes to an ordered log, and each follower applies a prefix. With asynchronous replication, a leader acknowledgement does not imply an immediately visible read on any follower. Deterministic replicas reach the same state when they apply the same log.

## Run the lab

Read the [JavaScript source](./src/demo.js) and [tests](./test/demo.test.js). From this chapter:

```sh
node src/demo.js
node --test test/demo.test.js
```

A fixed leader supplies log entries on demand. There is no persistence, election, divergent-log handling, or interprocess transport. This is not a replication protocol for arbitrary failures.

## Change one assumption

Leave the follower one entry behind and compare reads after a rename. For read-your-writes behavior, where could you route the read, or what position should you wait for?
