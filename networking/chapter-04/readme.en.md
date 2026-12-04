# 04 · Network Layer: IPv4 and Longest-Prefix Matching

[简体中文](./readme.md) · [Textbook lectures](https://gaia.cs.umass.edu/kurose_ross/lectures.php) · [Source](./src/demo.js) · [Tests](./test/demo.test.js)

The network layer moves datagrams toward a destination. **Forwarding** asks which outgoing path to use for this packet; **routing** asks where the entries in that table come from. A control plane obtains rules from configuration or routing protocols; the data plane applies them per packet. This lab models only destination lookup in the data plane.

**CIDR prefixes.** A `/25` fixes the first 25 bits of an IPv4 address, leaving 7 variable bits and 128 possible addresses. When multiple prefixes match, the longest wins, independent of insertion order for different lengths. The `/0` default is a fallback; no match without it is a different outcome. The lookup converts addresses to exactly representable unsigned 32-bit numbers and uses block sizes instead of JavaScript's signed bitwise operators.

**Read the output.** `192.0.2.201` matches the default, `192.0.2.0/24`, and `192.0.2.128/25`; the `/25` wins. `192.0.2.8` matches only the first two, so it takes the `/24`. The lab uses documentation addresses and sends no packets.

**Change the model.** Add `192.0.2.201/32`, then remove the default route. Predict whose next hop changes and what now returns `null`. Write assertions for boundary addresses ending in 127 and 128.

**Scope.** No dynamic routing, real interfaces, ARP, IPv6, TTL, fragmentation, or multipath. Sorting and linear scans make the mechanism visible; they do not describe how router hardware implements lookup. Further reading: [RFC 4632](https://www.rfc-editor.org/rfc/rfc4632.html).

## Run from this chapter directory

```sh
node src/demo.js
node --test
```
