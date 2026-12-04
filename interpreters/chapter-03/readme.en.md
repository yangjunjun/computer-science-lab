# Chapter 3: AST Evaluation and Environments

[中文](./readme.md) · [Reading](https://craftinginterpreters.com/evaluating-expressions.html)

A tree-walk interpreter implements the meaning of each AST node directly. It looks up names in an environment at runtime rather than replacing them with numbers ahead of time.

## Core concepts

- **Dispatch.** A number returns its value. A binary expression evaluates both subtrees before applying its operator. Name lookup belongs to the environment.
- **Environment chains.** Search the current frame first, then follow its outer link. An inner binding shadows an outer one without changing it.
- **Language-level choices.** Division by zero throws rather than inheriting JavaScript’s Infinity. Declarations run in source order; referencing an undefined name fails.

## Example and scope

`let price = 8; let count = 3; price * count - 2` prints `22`. Change the second declaration to `let count = price - 5;`, then swap the declaration order to expose the dependency.

This chapter runs numbers, names, arithmetic, and top-level declarations. The parser recognizes function nodes, but their runtime semantics arrive next.

From this chapter directory, run the [demo](./src/demo.js) and [tests](./test/demo.test.js) with Node.js 20+ and no dependencies:

```sh
node src/demo.js
node --test test/demo.test.js
```

## Exercise

Trace which frame supplies each name. Create an inner and outer frame that both define `a`, with `b` only in the outer frame. Verify that shadowing did not mutate the outer `a`.
