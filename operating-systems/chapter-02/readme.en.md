# 02. Paging, Address Translation, and the TLB

[简体中文](./readme.md) · [OSTEP reading](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf) · [OSTEP: TLBs](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf)

## Key ideas

- A virtual address consists of a virtual page number (VPN) and an offset. The page table maps the VPN to a physical frame number (PFN); physical address = PFN × page size + the original offset.
- A TLB caches recent translations. A TLB miss is not the same as a page fault: the page table may still contain a present mapping. Access permissions apply even to cached translations.
- With 256-byte pages, virtual address 270 has VPN 1 and offset 14. If it maps to frame 7, the physical address is 1806. A write to that read-only page still fails.

## Model limits

A single process with a fixed page table and an exact software LRU TLB. Nonresident and unmapped pages both report not-present. The model has no fault handler, multilevel walk, address-space switches, or hardware timing.

## Exercise

Shrink the TLB to two entries and access A, B, A, C, B. Predict the cache order after each step, then verify the hit sequence. Make the final access a write to a read-only page and explain why a miss and a protection fault can occur together.

## Run

[Demo source](./src/demo.js) · [Tests](./test/demo.test.js)

From this chapter directory, with Node.js 20+ and no dependencies:

```sh
node src/demo.js
node --test
```
