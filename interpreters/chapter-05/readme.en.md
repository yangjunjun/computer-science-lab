# Chapter 5: Bytecode and a Stack VM

[中文](./readme.md) · [Reading](https://craftinginterpreters.com/a-virtual-machine.html)

Once a program is lowered to a linear instruction sequence, execution no longer needs to visit the AST recursively. A program counter and operand stack drive this arithmetic subset.

## Core concepts

- **Compilation transforms; it does not run.** The compiler emits both operands before a `BINARY` instruction, so both values are already on the stack at execution time.
- **Stack effects.** `PUSH` and `LOAD` add a value; `DEFINE` consumes one. Binary operations pop right before left and then push a result.
- **Differential tests.** Run the same arithmetic program with both the tree-walk interpreter and compiler + VM. Subtraction and division reveal accidentally reversed operands.

## Example and scope

`let x = 8; (x - 2) * 3` prints an instruction table and result `18`. The first `BINARY -` transforms the stack from `[8, 2]` to `[6]`.

Instructions are JavaScript objects, not compact binary bytes. The VM rejects function ASTs and implements no jumps, call frames, upvalues, or garbage collector.

From this chapter directory, run the [demo](./src/demo.js) and [tests](./test/demo.test.js) with Node.js 20+ and no dependencies:

```sh
node src/demo.js
node --test test/demo.test.js
```

## Exercise

Add an optional step tracer that reports `{ pc, op, stack }`. Copy each stack snapshot, then test that later instructions cannot mutate the earlier snapshots.
