# Chapter 2: Parsing and ASTs

[中文](./readme.md) · [Reading](https://craftinginterpreters.com/parsing-expressions.html)

The parser turns a token stream into a tree. Parent–child relationships make evaluation order explicit, so the evaluator need not reconsider precedence.

## Core concepts

- **Program grammar.** Zero or more `let name = expr;` declarations precede a required result expression, followed by EOF.
- **Binding power.** Precedence climbing demands a higher minimum precedence on the right operand for left-associative operators, so `9 - 4 - 2` means `(9 - 4) - 2`.
- **Unary and postfix rules.** Calls bind tighter than unary minus. Postfix calls can chain, so `f(1)(2)` calls the result of `f(1)`.

## Example and scope

In `let x = 2; x + 3 * (4 - 1)`, the result tree is rooted at addition. Its right subtree is multiplication, with subtraction nested inside it.

This is a small original expression language, not JavaScript or Lox. A `fn(x) expr` body extends as far as the expression allows; write `(fn(x) x)(1)` to call it immediately.

From this chapter directory, run the [demo](./src/demo.js) and [tests](./test/demo.test.js) with Node.js 20+ and no dependencies:

```sh
node src/demo.js
node --test test/demo.test.js
```

## Exercise

Add right-associative `^` and test that `2 ^ 3 ^ 2` parses as `2 ^ (3 ^ 2)`. Decide how `-2 ^ 2` should parse and add a test for that rule.
