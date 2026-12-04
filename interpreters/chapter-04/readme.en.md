# Chapter 4: Functions, Calls, and Closures

[中文](./readme.md) · [Reading](https://craftinginterpreters.com/functions.html)

A function value carries parameters, a body, and a definition environment. If a function escapes its creating call, later calls can still use that captured environment.

## Core concepts

- **Functions are values.** Evaluating `fn(x) ...` creates a closure without running its body.
- **Calls evaluate before entering.** The callee and arguments are evaluated in the caller’s environment, checked for callability and arity, then bound in a fresh frame.
- **Lexical scope.** The new frame links to the closure’s saved environment, not the caller’s. Two calls to a factory capture different frames.

## Example and scope

The demo calls `add3(4)` inside a function which binds `n` to `100`. The closure captures the top-level `n = 10` and the factory parameter `x = 3`, so the result is `17`, not `107`.

Only expression bodies and fixed arity are supported. No statement blocks, assignment, conditionals, or separate static resolution pass.

From this chapter directory, run the [demo](./src/demo.js) and [tests](./test/demo.test.js) with Node.js 20+ and no dependencies:

```sh
node src/demo.js
node --test test/demo.test.js
```

## Exercise

Temporarily replace `new Environment(callable.environment)` with `new Environment(env)` and explain the lexical-scope test failure. Restore it, then write a test that distinguishes two nested captures of a same-named parameter.
