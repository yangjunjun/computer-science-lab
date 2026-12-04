# 02 · Application Layer: HTTP and Conditional Requests

[简体中文](./readme.md) · [Textbook lectures](https://gaia.cs.umass.edu/kurose_ross/lectures.php) · [Source](./src/demo.js) · [Tests](./test/demo.test.js)

Application protocols let independent processes agree on message meaning. An HTTP request describes a method, target, and headers; a response carries a status and optional representation content. HTTP statelessness means a request can be understood without knowing a previous request, not that servers cannot store resources or maintain sessions.

**Two different cache decisions.** A fresh copy may be reused directly. Otherwise the client can validate it with the origin. Here the client always revalidates, sending the cached `ETag` as `If-None-Match`. A matching tag yields `304`: the server sends no new body and the client reuses the cached one. A mismatch yields `200` and the current content. Paths remain separate cache entries even if their tag strings happen to match.

**Read the output.** One path yields `200 → 304 → 200`. The second body's bytes come from the client's stored copy; the third come from the new version on the server. A body delivered to the application need not be a body sent over the network.

**Change the model.** Revalidate only every other request, then update the origin during a skipped validation. Predict and test which version is delivered. Explain the tradeoff between avoiding a round trip and serving stale data.

**Scope.** The locally called `put` is not an HTTP PUT implementation. The model covers GET and one exact strong-tag comparison only. No freshness rules, weak tags, wildcard, intermediaries, negotiation, wire parser, or connection. See [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#name-if-none-match) for the real field semantics.

## Run from this chapter directory

```sh
node src/demo.js
node --test
```
