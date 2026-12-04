# 02 · Indexes and Query Planning

[中文](./readme.md) · [Demo](./src/demo.js) · [Tests](./test/demo.test.js)

The same range query can scan the table or locate its boundaries in an ordered index and fetch records by row location. Here the records are not organized by price; a separate index stores prices and row offsets. Two binary searches for the endpoints of `[min, max)` include every duplicate at the lower bound and exclude the upper bound.

An optimizer compares estimated costs rather than fully running every alternative first. The demo prices a scan at one unit per row and an index path at a navigation cost plus three units per predicted match. That illustrates why a selective predicate can favor an index while a wide range can favor scanning. The access path changes neither set of matching rows; their order may change without `ORDER BY`.

**Run:** `node src/demo.js` picks an index for a narrow interval and a scan for a wide one. Run `node --test test/demo.test.js` to compare both paths.

**Model limits:** The index is a sorted static array, not a B+ tree. The cost constants are illustrative, with no page reads, cache effects, clustering, index-only scans, write costs, or statistics collection.

**Question:** Deliberately overestimate the matches for a narrow range. What changes about the result and the selected plan? If all requested columns can instead be read directly from the index, which part of the formula should change?

[Further study: PostgreSQL indexes](https://www.postgresql.org/docs/current/indexes-intro.html) · [Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
