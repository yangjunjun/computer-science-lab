# Interpreters

[简体中文](./readme.md) · [Repository home](../readme.en.md) · [Primary resource](https://craftinginterpreters.com/)

Move from characters to tokens, ASTs, closures, bytecode, and a virtual machine.

| Chapter | English | Lab |
| --- | --- | --- |
| 01 | [Lexical Scanning](./chapter-01/readme.en.md) | [JS](./chapter-01/src/demo.js) |
| 02 | [Parsing and ASTs](./chapter-02/readme.en.md) | [JS](./chapter-02/src/demo.js) |
| 03 | [AST Evaluation and Environments](./chapter-03/readme.en.md) | [JS](./chapter-03/src/demo.js) |
| 04 | [Functions, Calls, and Closures](./chapter-04/readme.en.md) | [JS](./chapter-04/src/demo.js) |
| 05 | [Bytecode and a Stack VM](./chapter-05/readme.en.md) | [JS](./chapter-05/src/demo.js) |

## Run

Run from this topic directory. No dependencies to install.

```sh
node chapter-01/src/demo.js
node --test
```

## Capstone

Add one expression form and explain what layers change. Compare the AST evaluator and the VM on their common input subset.
