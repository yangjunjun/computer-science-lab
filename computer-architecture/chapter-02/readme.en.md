# 02 How Instructions Execute

[简体中文](readme.md) · [Demo](src/demo.js) · [Tests](test/demo.test.js)

**An instruction set architecture (ISA) specifies what a program can observe; a microarchitecture implements it.** This toy ISA has a program counter (PC), two general-purpose registers, a zero flag, and data memory. Each instruction has a rule that transforms that state.

1. Fetch the instruction at the PC and decode its operation and operands.
2. Advance the PC by default. Loads and stores move values between registers and checked memory addresses.
3. Arithmetic changes registers, while `test` updates the zero flag. A conditional branch may override the default next PC based on that flag.
4. `halt` stops execution. A step limit catches an unexpectedly endless loop in the demo.

The program reads 4 from memory, adds the descending counter into an accumulator, and stores 10 in the second memory slot. Only the machine's data and control state change from one iteration to the next, not the instructions. The demo uses already-decoded arrays and does not model actual x86-64 encoding, calling conventions, exceptions, or a pipeline.

```sh
node src/demo.js
node --test test/demo.test.js
```

**Try it:** Use input 3. Before running the program, write down `a` and `b` each time the PC reaches 5, then check the trace. Remove the `test` inside the loop and explain what the stale flag does.
