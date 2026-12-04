# 05 Partitioning and Consistent Hashing

[简体中文](./readme.md) · [Topic index](../readme.en.md) · [Primary resource](https://dataintensive.net/)

## Core model

Partitioning distributes keys across machines. With hash(key) % N, changing N remaps many keys. In a hash ring, a key belongs to the first clockwise virtual node, so an added node receives neighboring ranges.

## Run the lab

Read the [JavaScript source](./src/demo.js) and [tests](./test/demo.test.js). From this chapter:

```sh
node src/demo.js
node --test test/demo.test.js
```

This lab maps keys only; it does not move real data or handle replication, hot keys, or failures. Virtual nodes can smooth load without guaranteeing balance. Deterministic hashing makes the experiment repeatable.

## Change one assumption

Add a fourth node to a three-node ring and record the old and new owners for ten keys. Repeat with hundreds, then ask how busy the hottest node is and whether migration ratio alone is sufficient.
