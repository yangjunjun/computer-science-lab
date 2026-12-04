# Chapter 1: Complexity and Sorting

[中文](./readme.md) · [Skiena’s algorithms course](https://www3.cs.stonybrook.edu/~skiena/373/)

**Complexity describes growth, not elapsed seconds.** Big-O is an asymptotic upper bound; Θ is a tight asymptotic bound. Define the input size and counted operation, then distinguish worst-case work from auxiliary space. A recursion tree can have logarithmic depth without having logarithmically many nodes.

**Choose a sort from its constraints.** Insertion sort can work well on short or almost sorted inputs. Merge sort divides the input, sorts each half, and merges them in linear time. Across Θ(log n) levels, this implementation does Θ(n log n) work and uses Θ(n) peak auxiliary space. Taking the left item on ties preserves input order. The worst-case comparison lower bound does not apply unchanged to models with extra structure such as a bounded integer key range.

## Example: Merge sort

From this chapter directory, run with Node.js 20 or later and no dependencies. See the [source](./src/demo.js) and [tests](./test/demo.test.js).

```sh
node src/demo.js
node --test test/demo.test.js
```

Expected output (ignoring formatting differences): `[1, 2, 4, 4, 8]`.

**Try it:** Change `<=` to `<` and predict which test fails for duplicate keys. Then compare the number of comparisons against insertion sort on an already sorted input.
