# Chapter 1: Lexical Scanning

[中文](./readme.md) · [Reading](https://craftinginterpreters.com/scanning.html)

A scanner turns characters into tokens that the parser can reason about. It answers “is this a number or a name?” rather than deciding whether the whole program follows the grammar.

## Core concepts

- **Kind, lexeme, and value.** The lexeme `12.50` retains its trailing zero; its numeric value is `12.5`. Different consumers can use different fields.
- **Longest match and keywords.** Read the full identifier before checking the keyword table, so `letter` is a name rather than `let` followed by `ter`.
- **Source spans and termination.** Zero-based, half-open UTF-16 offsets identify each token. An EOF token makes the stopping point explicit.

## Example and scope

The demo scans `let net = revenue - 2.5;`. The minus sign is a separate token, not part of `2.5`.

Supports ASCII identifiers, simple decimal numbers, and the required punctuation, not comments, strings, exponents, or Unicode identifiers.

From this chapter directory, run the [demo](./src/demo.js) and [tests](./test/demo.test.js) with Node.js 20+ and no dependencies:

```sh
node src/demo.js
node --test test/demo.test.js
```

## Exercise

Add `//` comments without swallowing `/` division. Test `8 / 2 // note\n`: the comment must disappear, but the EOF offset must still equal the source length.
