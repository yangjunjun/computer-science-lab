# Chapter 5: Dynamic Programming and Backtracking

[中文](./readme.md) · [Skiena’s algorithms course](https://www3.cs.stonybrook.edu/~skiena/373/)

**Backtracking explores choices; dynamic programming combines repeated states.** With unlimited coins, picking one coin at a time revisits the same remaining amount. When only the minimum count matters and past choices do not restrict future ones, the amount is a sufficient state. Set dp[0] = 0. For amount x, minimize dp[x-c] + 1 over denominations c that fit. Positive denominations make dependencies point to smaller amounts, so fill the table in increasing order.

**Include everything in the state that affects the future.** If a coin can be used only once, equal balances with different coins still available are not equivalent. Backtracking is useful when actual solutions must be enumerated, and pruning can coexist with DP. Time is O(Ak) and space O(A) for amount A and k denominations. Since A is a numeric value, this does not imply polynomial time in the binary input length.

## Example: Minimum coin change

From this chapter directory, run with Node.js 20 or later and no dependencies. See the [source](./src/demo.js) and [tests](./test/demo.test.js).

```sh
node src/demo.js
node --test test/demo.test.js
```

Expected output (ignoring formatting differences): `Minimum coins: 2`.

**Try it:** For amount 6 and coins [1, 3, 4], find where the greedy choice fails by hand. Then add a table that reconstructs one optimal coin selection.
