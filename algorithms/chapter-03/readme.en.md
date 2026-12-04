# Chapter 3: Graphs and Shortest Paths

[中文](./readme.md) · [Skiena’s algorithms course](https://www3.cs.stonybrook.edu/~skiena/373/)

**Your graph model determines what the answer means.** Vertices represent entities; edges represent relations. Decide whether edges are directed and weighted. Adjacency lists suit sparse graphs and allow an O(V + E) scan. A matrix can answer edge-existence queries directly but takes Θ(V²) storage.

**BFS expands in layers; DFS goes deep before backtracking.** On an unweighted graph, BFS first discovers each vertex along a minimum-edge path. Mark on enqueue to avoid adding vertices repeatedly. Parent links reconstruct one shortest path. DFS can support connectivity, cycle detection, and topological sorting of a DAG, but does not generally find shortest paths. Consider Dijkstra for nonnegative weights; its reasoning does not extend to negative edges.

## Example: Breadth-first search

From this chapter directory, run with Node.js 20 or later and no dependencies. See the [source](./src/demo.js) and [tests](./test/demo.test.js).

```sh
node src/demo.js
node --test test/demo.test.js
```

Expected output (ignoring formatting differences): `['A', 'C', 'E']`.

**Try it:** Make one edge in the minimum-hop path very expensive and add a longer but cheaper route. What does BFS still guarantee, and what does it no longer optimize?
