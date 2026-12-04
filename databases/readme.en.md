# Databases

[简体中文](./readme.md) · [Repository home](../readme.en.md) · [Primary resource](https://15445.courses.cs.cmu.edu/fall2025/)

Connect queries, indexes, and pages to isolation and recovery, then compare guarantees for the same write.

| Chapter | English | Lab |
| --- | --- | --- |
| 01 | [Relational Operators](./chapter-01/readme.en.md) | [JS](./chapter-01/src/demo.js) |
| 02 | [Indexes and Query Planning](./chapter-02/readme.en.md) | [JS](./chapter-02/src/demo.js) |
| 03 | [Pages and Record Layout](./chapter-03/readme.en.md) | [JS](./chapter-03/src/demo.js) |
| 04 | [Transactions and Isolation](./chapter-04/readme.en.md) | [JS](./chapter-04/src/demo.js) |
| 05 | [Durability and Recovery](./chapter-05/readme.en.md) | [JS](./chapter-05/src/demo.js) |

## Run

Run from this topic directory. No dependencies to install.

```sh
node chapter-01/src/demo.js
node --test
```

## Capstone

Compare scan and index paths for one query, then simulate a crash and explain which writes remain visible.
