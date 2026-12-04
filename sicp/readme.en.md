# SICP JS Study Notes

[简体中文](./readme.md)

This is the programming lab for [Teach Yourself Computer Science](https://teachyourselfcs.com/#programming). It follows the [JavaScript edition of SICP](https://sourceacademy.org/sicpjs/); the [comparison edition](https://sicp.sourceacademy.org/chapters/1.html) provides a searchable section index. These are original notes and teaching implementations, not a translation or a complete exercise answer key.

| Ch. | English | 中文 | One question to answer |
| --- | --- | --- | --- |
| 01 | [Building Abstractions with Functions](./chapter-01/readme.en.md) | [第 1 章](./chapter-01/readme.md) | Why can a recursive function describe an iterative process? |
| 02 | [Building Abstractions with Data](./chapter-02/readme.en.md) | [第 2 章](./chapter-02/readme.md) | How can different representations share one interface? |
| 03 | [Modularity, Objects, and State](./chapter-03/readme.en.md) | [第 3 章](./chapter-03/readme.md) | How does a closure retain state, and when does evaluation order matter? |
| 04 | [Metalinguistic Abstraction](./chapter-04/readme.en.md) | [第 4 章](./chapter-04/readme.md) | How does an evaluator define the rules for evaluation, calls, and search? |
| 05 | [Computing with Register Machines](./chapter-05/readme.en.md) | [第 5 章](./chapter-05/readme.md) | How do evaluation and compilation become register, stack, and instruction operations? |

## Run locally

Use Node.js 20 or newer. There are no dependencies to install. Each chapter's README links the relevant book sections, source files, and runnable commands.

```bash
cd sicp
npm test
```

Use `src/` to inspect or run examples and `test/` to check behavior and boundary cases with Node's built-in test runner. Unlike the book's Source environment, these examples do not require globals such as `pair` or `display`. Some book systems are deliberately simplified; see the relevant chapter for scope and limits.

After reading a section, predict the result before running its example. Then change one assumption and see which conclusions survive.

## Run one example per chapter

Run these from `sicp/` too. Chapters 3, 4, and 5 give three ways to see how a program runs: a control stack, an evaluator, and a register machine.

```bash
node chapter-01/src/processes.js
node chapter-02/src/2.3-symbolic-data.js
node chapter-03/src/cse-machine.js
node chapter-04/src/evaluator.js
node chapter-05/src/machine.js
```
