# 05 · Durability and Recovery

[中文](./readme.md) · [Demo](./src/demo.js) · [Tests](./test/demo.test.js)

Waiting for every data page to reach disk before acknowledging a commit may require expensive random writes. With write-ahead logging (WAL), records describing changes become durable before the associated data pages. This demo durably flushes through the commit record before returning success, without forcing the pages out immediately.

The restart reads the durable log prefix and replays updates only for transactions with durable commit records. Each update has a log sequence number (LSN); each stored page carries the LSN it reflects. Recovery skips records no newer than the page, so repeating replay cannot restore an older value over a newer one.

**Run:** `node src/demo.js` commits without flushing the data page and then recovers it. Use `node --test test/demo.test.js` to check the write-order rule, incomplete transactions, and repeatable recovery.

**Model limits:** The “disk” is an in-memory object, without real `fsync`. This no-steal example never flushes uncommitted changes, so only redo is needed. It does not model concurrent write conflicts, checkpoints, WAL truncation, torn writes, or recovery with undo.

**Question:** Compare crashes after the update log is durable but before its commit record, and after the commit record is durable but before the data page. Which changes survive each crash? When does redo alone stop being sufficient if uncommitted pages can reach disk?

[Further study: PostgreSQL write-ahead logging](https://www.postgresql.org/docs/current/wal-intro.html)
