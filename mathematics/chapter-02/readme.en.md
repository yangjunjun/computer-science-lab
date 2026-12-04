# 02 Relations, Partial Orders, and Dependency Graphs

[简体中文](./readme.md) · [Topic index](../readme.en.md) · [Primary resource](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/)

## Core model

A relation is a set of ordered pairs. Edges express direct constraints; reachability adds indirect constraints. Reflexive reachability in a DAG forms a partial order. A topological order is one compatible linear order and need not be unique.

## Run the lab

Read the [JavaScript source](./src/demo.js) and [tests](./test/demo.test.js). From this chapter:

```sh
node src/demo.js
node --test test/demo.test.js
```

The lab maintains the available set using in-degrees: only a node with no remaining prerequisite may be removed. It models a fixed finite graph.

## Change one assumption

Make test depend on both build and lint. Construct two valid schedules, then add an edge that rules out only one.
