# Chapter 5 · Computing with Register Machines

[简体中文](readme.md) · [Textbook chapter](https://sourceacademy.org/sicpjs/5)

The Chapter 4 evaluator leans on calls in the host language to express recursion. This chapter explains **how a call itself can work**. A program counter, registers, branches, and an explicit stack let us answer three different questions: Where do we go next? Where do we return? What must survive a call?

## 5.1 Designing register machines

- **5.1.1–5.1.2: Datapath versus controller.** A datapath describes how values move among registers and primitive operations; the controller decides when those values are read, written, or used to choose a branch. We can name remainder and comparison operations for GCD without specifying their circuitry.
- **5.1.3: Subroutines and return addresses.** Multiple call sites can share one subroutine. Each call writes a return label into the continuation register, and the subroutine jumps indirectly through it when done.
- **5.1.4–5.1.5: A stack for unfinished work.** Recursive factorial still has to multiply by the original `n` after the call returns. Save both `n` and the previous return address and restore them in reverse order. If there is no work left, a tail call can reuse the current continuation instead of adding another pending frame. Assignment, tests, branches, jumps, saves, and restores are the basic building blocks.

## 5.2 Building a register-machine simulator

- **5.2.1: Machine state.** The model tracks registers, the program counter, the stack, and a condition flag. For simplicity the demo stores a test result in a named register and branches on it.
- **5.2.2–5.2.3: Assembly and execution.** The assembler maps labels to instruction positions. The book builds execution functions for instructions; the demo dispatches them through a `switch`. A label is not an executed instruction.
- **5.2.4: Measuring the machine.** Examining instruction counts and peak stack depth tells us things that the return value alone cannot. Compare the constant machine stack of GCD with the growing stack of non-tail-recursive factorial.

## 5.3 Allocation and garbage collection

- **5.3.1: Memory as vectors.** Represent pairs with parallel head and tail vectors: a tagged index identifies the two slots for one pair. We do not need a built-in list to define pair operations.
- **5.3.2: Reclaiming unreachable objects.** Start at roots such as registers, environments, and stack slots. The book's copying collector moves reachable objects into another region and rewrites references. Forwarding pointers make sharing and cycles safe to traverse without repeatedly copying the same object. The demo delegates memory management to Node; it has no custom heap or collector.

## 5.4 The explicit-control evaluator

- **5.4.1: Dispatch on syntax.** Keep the current component, environment, result, and continuation in registers. The evaluator's dispatcher chooses a control path instead of letting nested host-language calls implicitly represent that path.
- **5.4.2: Function application and tail position.** Evaluate the operator and arguments, enter the body, and save the current environment and continuation when needed. A call in tail position can use the caller's continuation; this does not make all recursive programs constant-space.
- **5.4.3–5.4.4: Blocks, assignments, declarations, and the evaluator loop.** Blocks extend environments, assignments update existing bindings, and declarations install computed values in their bindings. A read–evaluate–print loop drives repeated evaluation. The factorial example illustrates continuation and stack behavior, not a full evaluator.

## 5.5 Compilation

- **5.5.1–5.5.3: Turn syntax into instructions.** Compile each kind of component recursively, place its result in the chosen target register, and specify whether execution continues, jumps, or returns. Applications and return statements must honor a calling convention.
- **5.5.4–5.5.5: Combine instruction sequences.** Record which registers a sequence reads or changes; save a register only when later instructions still need its value and intervening instructions overwrite it. Read emitted code to see where stack operations are actually needed.
- **5.5.6–5.5.7: Lexical addresses and interoperability.** A statically known binding can be accessed by frame depth and slot index instead of by looking up its name at runtime. Compiled and interpreted code can call into one another when they agree on a calling convention and runtime representations.

## Run the examples

From this chapter's directory with Node.js 20+ (no dependencies):

```sh
node src/machine.js
node src/compiler.js
node --test test/chapter.test.js
```

| File | What to observe |
| --- | --- |
| [src/machine.js](src/machine.js) | The update `(a, b) → (b, a % b)` preserves the GCD. The example returns 2 for `gcd(206, 40)` with peak stack depth 0. By contrast `5!` returns 120 with depth 10, two saved values per non-base call. |
| [src/compiler.js](src/compiler.js) | Compile a hand-built arithmetic AST into instructions for the same machine. The compiler saves the left operand before evaluating the right subtree, so `10 - 2 * 3` correctly evaluates to 4. |
| [test/chapter.test.js](test/chapter.test.js) | Check the instruction trace, stack behavior, emitted arithmetic, invalid labels, and the instruction limit. |

Tracing is optional. Its history array grows with the number of executed instructions, so the constant GCD stack describes the simulated machine, not the space used by the host to retain the trace. The toy compiler does not include a parser, function calls, lexical addressing, or a register-saving optimization.

**Try it:** Add an accumulator register and implement tail-recursive factorial. Predict and measure the maximum stack depth for both versions of `5!`.
