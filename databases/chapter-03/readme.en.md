# 03 · Pages and Record Layout

[中文](./readme.md) · [Demo](./src/demo.js) · [Tests](./test/demo.test.js)

A storage engine typically manages space in pages while records occupy locations inside those pages. This example models a page with a Node `Buffer`. Each nine-byte fixed-width slot has a one-byte occupancy marker followed by two signed 32-bit little-endian fields. Reading an address `{page, slot}` decodes bytes rather than retrieving an existing JavaScript object.

An insert first looks for a free slot, allocating a page if necessary. Deletion releases a slot without moving other rows, so their addresses stay stable. The same slot can be reused, however: do not mistake an old address for a permanent logical record ID.

**Run:** `node src/demo.js` prints addresses and the first page in hexadecimal. Run `node --test test/demo.test.js` for reuse, new-page allocation, and bounds checks.

**Model limits:** There are no files, buffer pool, variable-length fields, slot directory, free-space index, or multiple versions. A real slotted page can let the record bytes move while preserving the slot number used to reach them.

**Question:** How would an arbitrary-length string break the fixed-width formula? Could the page header maintain a table of offsets and lengths so records can move without changing slot numbers?

[Further study: PostgreSQL database page layout](https://www.postgresql.org/docs/current/storage-page-layout.html)
