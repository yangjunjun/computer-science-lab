# Chapter 1: Building Abstractions with Functions

[中文](./readme.md) · [SICP JS, Chapter 1](https://sourceacademy.org/sicpjs/1)

This chapter moves through three levels: **write a rule, predict the process it produces, and extract the pattern shared by several rules**. Two programs can produce the same answer while behaving quite differently in time, space, or convergence.

## 1.1 The elements of programming

- **1.1.1–1.1.4 Expressions, names, combinations, and compound functions.** An expression produces a value, a declaration gives that value a name, combinations compose operations, and a function turns a whole combination into a reusable operation.
- **1.1.5–1.1.6 Substitution and conditionals.** To reason about a simple function without mutation or similar effects, substitute argument values for its parameters. A JavaScript call evaluates its arguments before running the body; a conditional expression evaluates only the chosen branch. An ordinary helper function cannot replace that conditional without changing its behavior.
- **1.1.7–1.1.8 Newton's method, black boxes, and local names.** Average the current square-root guess with the complementary estimate obtained by dividing the input by that guess. The caller can use the square-root operation without knowing how guesses are maintained. [newton.js](./src/newton.js) stops when successive guesses change little relative to their size, avoiding a fixed absolute threshold on tiny inputs.

## 1.2 Functions and the processes they generate

- **1.2.1–1.2.3 Linear recursion, iteration, tree recursion, and growth.** Multiplication deferred until a recursive call returns builds up pending work. If each next step needs only a fixed number of state variables, write the process as a loop; recursive syntax alone does not tell you its space cost, and Node should not be assumed to eliminate tail calls. Counting change branches into excluding a denomination or using it at least once, producing a call tree with potentially repeated subproblems.
- **1.2.4–1.2.6 Fast powers, greatest common divisors, and primality.** Squaring reduces the exponent's scale by about half at each step, giving logarithmically many iterations. Euclid's algorithm preserves the GCD as it reduces the arguments until the remainder is zero. Trial division need not go past the square root; the textbook uses the Fermat test to introduce a probabilistic contrast, not as proof of primality after one pass. [processes.js](./src/processes.js) implements change counting, fast powers, and the GCD.

## 1.3 Higher-order functions

- **1.3.1–1.3.2 Passing functions as arguments.** Keep the control flow for summing a sequence, and let the caller decide what each term is and how to reach the next one. An arrow function can express each strategy without first giving it a name.
- **1.3.3–1.3.4 General methods and returning functions.** Fixed-point iteration repeatedly applies `f` to a guess; under suitable conditions the result satisfies `f(x) ≈ x`. Average damping returns a new function that changes the behavior of that iteration. In [higher-order.js](./src/higher-order.js), applying `2 / x` repeatedly from 1 alternates between 1 and 2; damping makes this example converge to the square root.

## Run the examples

Run these from the chapter directory with Node.js 20 or later. No dependencies are needed.

```sh
node src/newton.js
node src/processes.js
node src/higher-order.js
node --test test/chapter-01.test.js
```

Expected highlights: the square root of 2 is about 1.4142; there are 292 ways to make 100 cents; and the sum of the cubes from 1 to 4 is 100. The change example keeps the tree-recursive shape and is intended for small inputs. Powers use JavaScript `Number`, so exact integer results are not guaranteed outside its safe integer range.

**Try it:** Why does taking a 2-cent coin before two 1-cent coins not count as a separate solution from taking the same coins in reverse? Sketch the call tree for 4 cents with denominations 1 and 2, then predict what reversing the denominations changes in the result and in the tree.
