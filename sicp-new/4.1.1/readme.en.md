# 4.1.1 The Core of the Evaluator

[简体中文](./readme.md) · [Lesson index](../readme.en.md) · [Textbook](https://sourceacademy.org/sicpjs/4.1.1) · [Static comparison edition](https://sicp.sourceacademy.org/chapters/4.1.1.html)

## Predict first

```js
const x = 10;
const f = y => x + y;
const run = x => false ? f(missing) : f(2);

run(99);
```

**Does the last line produce `12`, produce `101`, or throw because `missing` is unbound?** Write down a prediction and its reason before opening the explanation.

<details>
<summary>Reveal the answer and explanation</summary>

## Answer: 12

| Step | Who | What happens |
| --- | --- | --- |
| 1 | `evaluate` | Evaluating the arrow assigned to `f` creates a closure carrying its definition environment. It does not run `x + y` yet. |
| 2 | `apply` | Calling `run(99)` creates a parameter frame with `x = 99`, then hands the body back to `evaluate`. |
| 3 | `evaluate` | The test is `false`, so only `f(2)` is evaluated. The entire `f(missing)` branch is skipped. |
| 4 | `apply` → `evaluate` | Calling `f` creates a frame with `y = 2`. Its parent is the definition environment stored in `f`, not the parameter frame of `run`. So lookup finds `x = 10` and the result is `12`. |

**The distinction:** A conditional evaluates only its selected branch. But for an ordinary call in that branch, the callee and argument expressions must evaluate before `apply`. Apply receives the function and argument values, not unevaluated argument syntax. Changing the test to `true` makes lookup of `missing` throw before entering `f`.

**How the textbook models this:** `evaluate` dispatches on syntax: a literal yields a value, a name triggers lookup, and a conditional selects a branch. The book translates operator combinations into ordinary calls; this demo also treats `x + y` as a call to primitive `+`. In `apply`, a primitive delegates to host JavaScript, while a compound function extends its saved environment and calls `evaluate` on its body. The book also handles statement sequences, blocks, declarations, assignments, and explicit `return`. This lab models the core loop and expression bodies, not the full interpreter.

</details>

## Verify locally

From the repository root with Node.js 20+; no installation is needed.

```sh
node sicp-new/4.1.1/src/demo.js
node --test sicp-new/4.1.1/test/demo.test.js
```

The [source](./src/demo.js) uses a hand-built AST, not Source Academy globals or JavaScript’s built-in `eval`. The [tests](./test/demo.test.js) cover lexical scope, branch selection, and eager argument evaluation.
