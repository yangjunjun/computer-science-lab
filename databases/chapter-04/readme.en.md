# 04 · Transactions and Isolation

[中文](./readme.md) · [Demo](./src/demo.js) · [Tests](./test/demo.test.js)

Transactions must define both which operations commit together and which versions concurrent readers see. This demo uses a logical clock for toy snapshot isolation. A transaction pins a snapshot at start, sees its own buffered writes, and checks for newer writes to its keys before publishing its updates under one commit timestamp.

Snapshot isolation is not serializability. Suppose the invariant is that at least one doctor must be on call. Two doctors each see the other on duty in their respective snapshots and remove themselves. They write distinct keys, so neither has a direct write-write conflict. Both commit, leaving nobody on call. This is write skew.

**Run:** `node src/demo.js` reproduces write skew. Run `node --test test/demo.test.js` for snapshot reads and same-key write conflicts.

**Model limits:** This models a chosen interleaving in one JavaScript process. It omits threads, predicate locking, range queries, storage I/O, version cleanup, and configurable isolation. A commit returning `false` means none of that transaction's writes were published.

**Question:** Can both transactions write a shared roster-version key to deliberately introduce a conflict? If you instead use serializable isolation, what retry behavior should the application implement?

[Further study: PostgreSQL transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
