# Operating Systems

[简体中文](./readme.md) · [Repository home](../readme.en.md) · [Primary resource](https://pages.cs.wisc.edu/~remzi/OSTEP/)

Explain system behavior through virtualization, concurrency, and persistence.

| Chapter | English | Lab |
| --- | --- | --- |
| 01 | [CPU Scheduling: FIFO and Round Robin](./chapter-01/readme.en.md) | [JS](./chapter-01/src/demo.js) |
| 02 | [Paging, Address Translation, and the TLB](./chapter-02/readme.en.md) | [JS](./chapter-02/src/demo.js) |
| 03 | [Concurrency, Races, and Mutual Exclusion](./chapter-03/readme.en.md) | [JS](./chapter-03/src/demo.js) |
| 04 | [Files, Directories, and Open File Handles](./chapter-04/readme.en.md) | [JS](./chapter-04/src/demo.js) |
| 05 | [Crash Consistency, Journaling, and Recovery](./chapter-05/readme.en.md) | [JS](./chapter-05/src/demo.js) |

## Run

Run from this topic directory. No dependencies to install.

```sh
node chapter-01/src/demo.js
node --test
```

## Capstone

Reproduce a lost update with an event trace, then add a test that fails if the corrected implementation regresses.
