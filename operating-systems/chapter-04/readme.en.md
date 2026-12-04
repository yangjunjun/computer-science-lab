# 04. Files, Directories, and Open File Handles

[简体中文](./readme.md) · [OSTEP reading](https://pages.cs.wisc.edu/~remzi/OSTEP/file-implementation.pdf) · [OSTEP: Files and Directories](https://pages.cs.wisc.edu/~remzi/OSTEP/file-intro.pdf)

## Key ideas

- A directory entry maps a name to an inode. An inode provides file identity and metadata. A hard link adds a name rather than copying bytes; a symbolic link instead stores a target path.
- After an open, the program uses a file descriptor to refer to an open-file object. Independent opens maintain separate read offsets; this demo advances those offsets in bytes, not characters.
- Removing a directory entry does not immediately erase the file. The model reclaims its inode only after the last hard link and the last open reference are gone.

## Model limits

One flat directory in memory with Buffer-backed contents. No path traversal, permissions, block allocation, buffering, device I/O, shared offsets from dup/fork, or durable storage.

## Exercise

Create two hard links and open the inode twice. Remove both names, then interleave reads and closes through the two descriptors. Add a test showing that the first close cannot reclaim the inode.

## Run

[Demo source](./src/demo.js) · [Tests](./test/demo.test.js)

From this chapter directory, with Node.js 20+ and no dependencies:

```sh
node src/demo.js
node --test
```
