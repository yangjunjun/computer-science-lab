# 05 · Link Layer: Switch Learning and Forwarding

[简体中文](./readme.md) · [Textbook lectures](https://gaia.cs.umass.edu/kurose_ross/lectures.php) · [Source](./src/demo.js) · [Tests](./test/demo.test.js)

The link layer moves frames between neighboring nodes and deals with framing, media access, and error detection. An Ethernet switch makes decisions using a link-layer forwarding table, whereas the router in the previous chapter uses the network-layer destination IP. These tables are not interchangeable.

**Learn from the source, forward by the destination.** A switch observes the source address and ingress port, then looks up the destination. A known destination goes to its recorded port, except that same-port traffic is filtered. Unknown unicast and broadcast go out all ports except ingress. The switch cannot learn a destination just because it appeared in the destination field.

**Read the output.** The first A → B frame learns A on port 1 and floods to ports 2 and 3. The reply learns B on port 2. The next A → B frame goes only out port 2.

**Change the model.** Move B to port 3. Let A send once before B sends anything, and predict which port the switch selects each time. Then consider how to age idle entries and write a test that does not depend on wall-clock time.

**Scope.** One switch, labels instead of encoded MAC addresses, and `*` as a broadcast marker. No frame parser, VLANs, aging, spanning tree, or loops. No real LAN traffic is sent.

## Run from this chapter directory

```sh
node src/demo.js
node --test
```
