# 03 · Transport Layer: Reliable Delivery and Sliding Windows

[简体中文](./readme.md) · [Textbook lectures](https://gaia.cs.umass.edu/kurose_ross/lectures.php) · [Source](./src/demo.js) · [Tests](./test/demo.test.js)

Transport provides end-to-end delivery services to applications. Ports help direct data to processes, while transports make different promises. UDP preserves datagram boundaries without promising reliable delivery; TCP is an ordered byte stream that does not preserve an application's write boundaries.

**A minimal reliability mechanism.** Senders number packets and use acknowledgements to track receipt. Receivers use sequence numbers to identify repeats and deliver only in order. The window bounds the range that has not been retired: if packet 0 is unacknowledged, packets 1 and 2 can be acknowledged without letting the left edge jump to 3. Unlike stop-and-wait, a window allows multiple packets to be outstanding. Selective repeat retransmits the unacknowledged sequence numbers rather than every packet after a gap.

**Read the trace.** Round 1 drops the data for packet 0 and the ACK for packet 1. The receiver initially buffers later packets. Retransmitting 0 and 1 enables delivery in the order A, B, C, D, with no second B at the application. A round is a simulation clock, not a physical duration.

**Change the model.** Run the same message sequence with windows of 1 and 3 and compare the number of rounds. Then drop just one ACK. Explain why the sender's view of a loss differs from the receiver's.

**Scope.** This is a round-based selective-repeat model, not TCP. It omits byte sequence numbers, real timers, checksums, cumulative acknowledgements, congestion control, flow control, and sequence-number wraparound.

## Run from this chapter directory

```sh
node src/demo.js
node --test
```
