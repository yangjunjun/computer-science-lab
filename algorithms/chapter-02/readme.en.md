# Chapter 2: Data Structures and Operation Costs

[中文](./readme.md) · [Skiena’s algorithms course](https://www3.cs.stonybrook.edu/~skiena/373/)

**List the operations before choosing a structure.** Dynamic arrays support indexed reads and efficient appends. Constant-time linked-list deletion needs a usable node or predecessor reference; finding that entry can still take linear time. Stacks and queues specify ordering, not storage. Hash-table performance depends on hashing and load; it is not unconditionally constant in the worst case. Consider a balanced search tree for sorted iteration or range queries.

**A heap gives a priority queue, not a fully sorted collection.** The binary min-heap invariant is that a parent is no larger than either child. Store the complete tree in an array. Insert by sifting up; remove the root by moving the last value there and sifting down. Peek is O(1), while sift operations cost O(log n), apart from occasional dynamic array resizing.

## Example: Binary min-heap

From this chapter directory, run with Node.js 20 or later and no dependencies. See the [source](./src/demo.js) and [tests](./test/demo.test.js).

```sh
node src/demo.js
node --test test/demo.test.js
```

Expected output (ignoring formatting differences): `[1, 3, 5, 12]`.

**Try it:** Construct a valid heap whose backing array is not sorted. Explain why it serves a timed-task scheduler but does not provide fast lookup of arbitrary values.
