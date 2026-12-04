# 03 Pipelines and Data Hazards

[简体中文](readme.md) · [Demo](src/demo.js) · [Tests](test/demo.test.js)

**A pipeline overlaps stages of different instructions.** This five-stage model uses instruction fetch (IF), decode (ID), execute (EX), memory access (MEM), and writeback (WB). Without stalls, `n>0` instructions finish in `n+4` cycles. A throughput of one completion per cycle does not mean the latency of one instruction is one cycle.

- **Read-after-write (RAW) hazard:** a consumer needs a result its producer has not made available. A source register depends on its most recent writer, not every prior instruction that wrote that name.
- **Forwarding:** EX can use a result available at the end of the previous cycle without waiting for register writeback. ALU results become available at the end of EX, load results at the end of MEM, so an immediately following load consumer still stalls for one cycle.
- **Without forwarding:** the demo assumes WB writes before a same-cycle ID read. An adjacent producer and consumer need two stall cycles under that assumption.

The demo prints stage cycles for a single-issue, in-order schedule. It does not compute values or model control hazards, resource contention, cache misses, or out-of-order cores.

```sh
node src/demo.js
node --test test/demo.test.js
```

**Try it:** Insert a register-independent ALU instruction between the load and its first consumer. Predict whether the schedule gets longer, then check whether more instructions necessarily means more cycles here.
