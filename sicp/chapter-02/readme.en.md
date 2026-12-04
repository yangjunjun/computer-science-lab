# Chapter 2: Building Abstractions with Data

[中文](./readme.md) · [Official comparison edition](https://sicp.sourceacademy.org/chapters/2.html)

Chapter 1 builds abstractions for computational processes. Chapter 2 uses constructors, selectors, and operations to specify **how data behaves**. Ask what the client needs to know and which details may change. A client should be able to add two rational numbers without knowing whether their components live in an array, an object, or a closure.

## 2.1 Data abstraction: isolate representation behind an interface

[Runnable source](./src/2.1-data-abstraction.js)

- **2.1.1 Rational numbers:** Agree on `makeRat`, `numer`, and `denom` before implementing addition. Centralize reduction and denominator signs in the constructor rather than repeating those rules at call sites.
- **2.1.2 Abstraction barriers:** Applications know rational operations, those operations know the constructor and selectors, and only the representation layer knows the pair implementation. Switching pairs to objects should affect only the bottom layer.
- **2.1.3 What counts as data:** A closure works as a pair if `head(pair(a,b)) === a` and `tail(pair(a,b)) === b`. A pair is a two-component building block, not itself the definition of a linked list.
- **2.1.4 Interval arithmetic:** Lower and upper bounds let uncertainty propagate. Multiplication takes extrema of all four endpoint products. A divisor interval that includes zero has no finite reciprocal interval.

Intervals also show what an abstraction can discard: if `x ∈ [1,2]`, then `x - x` is exactly zero. Treating the two occurrences as independent intervals produces the looser bound `[-1,1]`.

## 2.2 Hierarchical data: compose results that can be composed again

[Runnable source](./src/2.2-sequences.js)

- **2.2.1 Sequences:** A linked list chains pairs whose tails hold another list or `null`. Traversal gives us operations such as `map`, `filter`, and folding.
- **2.2.2 Hierarchical structures:** A child of a tree may be a tree in its own right. A traversal separates the leaf case from the rule for combining subtree results.
- **2.2.3 Sequences as a common interface:** Finding even elements and squaring them becomes a filter followed by a map. The stages agree on a sequence interface; a fold can then reduce that sequence to one result.
- **2.2.4 Picture language:** A painter receives a coordinate frame and produces segments. The `beside` combinator assigns two painters half a frame each and returns another painter, so the composition can nest.

Here the *closure property* means combining valid inputs yields another valid input for the same operation. It does not mean lexical capture in JavaScript. The recursive fold is intended for short lists; an iterative version is better for long lists in Node.

## 2.3 Symbolic data: make expressions into objects you can transform

[Runnable source](./src/2.3-symbolic-data.js)

- **2.3.1 Strings:** In an expression tree, the string `"x"` stands for a variable symbol. JavaScript does not look up a binding for `x` when building that tree.
- **2.3.2 Symbolic differentiation:** Recursively apply derivative rules according to node shape. Constructors remove simple identities like `+0` and `×1`. The result is an expression, not its value at a particular input.
- **2.3.3 Set representations:** Unordered lists, ordered lists, and search trees can support the same set interface. Two sorted, duplicate-free sequences can be intersected in linear time with two pointers; unsorted lists generally require more searching.
- **2.3.4 Huffman trees:** Repeatedly join the two lightest nodes to give frequent symbols short codes. Symbols live at leaves, so no complete codeword is a prefix of another and decoding can follow the tree.

The examples compare three uses of structure: expression shape determines transformation rules, set order affects runtime, and tree shape determines the prefix constraint in a code.

## 2.4 Multiple representations of one abstraction

[Runnable source](./src/2.4-multiple-representations.js)

- **2.4.1 Complex numbers:** Rectangular coordinates store real and imaginary parts. Polar coordinates store magnitude and phase. Each makes some operations more direct than others.
- **2.4.2 Tagged data:** The `rect` and `polar` tags tell the system how to interpret each payload. Both expose real part, imaginary part, magnitude, and phase.
- **2.4.3 Data-directed dispatch:** Register implementations by operation and representation tag. A new representation can install methods instead of adding another branch to each old operation. Message passing is an alternative that puts the dispatch inside the value itself.

## 2.5 Generic operations: combine values of different types

[Runnable source](./src/2.5-generic-arithmetic.js)

- **2.5.1 Generic arithmetic:** Use an operation and the full argument-type signature to select a method. `add(integer, integer)` and `add(rational, rational)` share an interface but dispatch to different implementations.
- **2.5.2 Mixed types:** The example promotes an exact integer to a rational with denominator 1. If there is no suitable method and no applicable conversion, it throws. Larger systems need explicit choices about coercion direction, loss of precision, and type hierarchies.
- **2.5.3 Symbolic algebra:** Store a sparse univariate polynomial as degree-to-coefficient entries. Adding like terms reuses generic arithmetic; dropping zero coefficients preserves sparsity. The example implements addition, not a full polynomial system.

## Run and practice

Run these commands from this chapter's directory. The examples use Node.js 20+ and CommonJS without Source Academy globals.

```sh
node src/2.1-data-abstraction.js
node src/2.2-sequences.js
node src/2.3-symbolic-data.js
node src/2.4-multiple-representations.js
node src/2.5-generic-arithmetic.js
node --test test/chapter-02.test.js
```

1. Replace the closure-based pair with a private array representation. Run the tests without editing clients of `makeRat`; which modules actually depended on the representation?
2. Extend symbolic differentiation to `["**", "x", 3]` with nonnegative integer constant exponents. Test exponents 0 and 1 and decide where simplification belongs.
3. Design an exact decimal type and define mixed addition with rationals. Which promotions are exact, and which conversions can only be approximate?
