# Distributed Systems

[简体中文](./readme.md) · [Repository home](../readme.en.md) · [Primary resource](https://dataintensive.net/)

Study what replication, consensus, and partitioning can guarantee without a global clock or reliable network.

| Chapter | English | Lab |
| --- | --- | --- |
| 01 | [Logical Clocks and Causal Order](./chapter-01/readme.en.md) | [JS](./chapter-01/src/demo.js) |
| 02 | [Leader–Follower Replication and Log Prefixes](./chapter-02/readme.en.md) | [JS](./chapter-02/src/demo.js) |
| 03 | [Consistency, Partitions, and Quorum Overlap](./chapter-03/readme.en.md) | [JS](./chapter-03/src/demo.js) |
| 04 | [Consensus: Terms and Majority Elections](./chapter-04/readme.en.md) | [JS](./chapter-04/src/demo.js) |
| 05 | [Partitioning and Consistent Hashing](./chapter-05/readme.en.md) | [JS](./chapter-05/src/demo.js) |

## Run

Run from this topic directory. No dependencies to install.

```sh
node chapter-01/src/demo.js
node --test
```

## Capstone

Simulate a five-node partition and compare behavior under majority writes and writes accepted by any replica.
