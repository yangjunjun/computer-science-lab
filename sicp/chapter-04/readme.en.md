# Chapter 4: Metalinguistic Abstraction

[中文](./readme.md) · [Textbook](https://sicp.sourceacademy.org/chapters/4.html)

When a problem is awkward to express, you can change the rules by which programs run instead of wrapping the same rules in another function. This chapter implements evaluation, then varies it: arguments can be computed on demand, an expression can have several candidate values, and a program can describe relations that the evaluator queries.

## 4.1 The Metacircular Evaluator

- **4.1.1–4.1.3: Core operations, syntax, and runtime data.** `evaluate` consumes an AST and an environment. For an application it evaluates the operator and operands, then hands their values to `apply`. Applying a compound function creates a frame whose outer environment is the **definition environment**, not the caller's. Syntax selectors insulate evaluation from the representation of an AST; the host JavaScript implements primitives, while a compound function holds parameters, body, and environment.
- **4.1.4–4.1.5: Running the evaluator and treating data as programs.** The entry point parses the input and evaluates the resulting AST in an environment populated with primitives. Keeping parsing separate makes program structure available for inspection or transformation.
- **4.1.6–4.1.7: Internal declarations and separate analysis.** An evaluator can scan declarations in a block to establish bindings, then initialize those bindings in execution order. A binding can exist before its value is readable. Analyzing AST nodes into executable procedures beforehand can avoid classifying the same syntax each time a function is called.

Trace `makeAdder` in [evaluator.js](./src/evaluator.js): the inner function reads `x` from the frame created by the first call. The demo constructs an AST by hand. It uses no `eval` and implements neither parsing nor declarations nor the full Source JS language.

## 4.2 Lazy Evaluation

- **4.2.1: Applicative versus normal order.** Applicative order evaluates arguments before application. Delaying a computation can skip unused work, including work that would otherwise never terminate.
- **4.2.2: Delay and force.** A thunk preserves a computation and its environment. Force it when a value is needed; with memoization, a later force can reuse the computed value.
- **4.2.3: Streams as lazy lists.** Demanding one node at a time lets a program consume a finite prefix of an unbounded sequence. Unlike the explicitly delayed streams in Chapter 3, delay can now be a property of the evaluator.

## 4.3 Nondeterministic Computing

- **4.3.1–4.3.2: Choice, constraints, and search.** `amb` specifies alternatives. When a constraint fails, search returns to a choice point and tries another alternative. This separates what must be true of a solution from the mechanics of visiting candidates.
- **4.3.3: Implementing choice points.** Success and failure continuations encode where to go next. Success can return a result together with a way to resume search; failure can revisit an earlier choice.

## 4.4 Logic Programming

- **4.4.1–4.4.2: Facts, rules, and queries.** A query finds variable bindings that make a relation hold instead of evaluating a function in one direction. Query conditions can share variables. Matching facts and unifying terms with rules can extend the bindings.
- **4.4.3–4.4.4: Declarative meaning versus execution.** A conclusion can follow logically without a particular search strategy finding it in finite time. Rule ordering and recursion matter in practice. The evaluator can represent each set of bindings as a frame and transform streams of frames as it evaluates a query.

[evaluation-strategies.js](./src/evaluation-strategies.js) illustrates delayed evaluation with memoized thunks, candidate search with a generator, and a two-hop relation with a join. These are small illustrations, not general-purpose evaluators: the generator does not implement general backtracking, and the relation example does not include unification or recursive rules.

## Run locally

From the chapter directory, use Node.js 20+; no dependencies to install:

```sh
node src/evaluator.js
node src/evaluation-strategies.js
node --test test/chapter.test.js
```

**Try it:** Make closures use the caller's environment in `evaluator.js`, then run the tests. Why does `x = 10` at the definition site turn into `x = 100` at the call site? Then add a visible side effect to an unused argument and compare what prints under eager and delayed evaluation.
