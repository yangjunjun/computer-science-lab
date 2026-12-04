# 04 Memory Hierarchy and Caches

[简体中文](readme.md) · [Demo](src/demo.js) · [Tests](test/demo.test.js)

**A cache uses a small amount of fast storage to avoid some accesses to slower storage.** Memory hierarchies exploit temporal locality (recently used values may be used again) and spatial locality (nearby bytes may be used soon). A cache transfers lines rather than one individual byte for each read.

- With `B` bytes per line and `S` sets, byte address `a` belongs to block `floor(a / B)`. The remainder of the block number divided by `S` is its set and the integer quotient is its tag. A hit requires the tag to match an entry in that set.
- A **direct-mapped** cache has one entry per set; a **set-associative** cache allows several tags in a set. The demo evicts the least recently used (LRU) entry when the set fills and updates recency on hits.
- The first reference to a block is cold. A miss on a previously seen block is not necessarily a conflict miss: compare against a fully associative cache of the same capacity to separate conflict from capacity effects.

With 16-byte lines and four sets, addresses 0 and 64 map to the same set with different tags. Two ways let the tags coexist, but adding ways without reducing sets also changes total capacity. The model uses one read-only cache level and omits write policy and prefetching.

```sh
node src/demo.js
node --test test/demo.test.js
```

**Try it:** Compare four sets with one way to two sets with two ways, keeping the total number of lines fixed. Construct a trace whose later references give distinct hit totals.
