# Computer Networking

[简体中文](./readme.md) · [Repository home](../readme.en.md) · [Primary resource](https://gaia.cs.umass.edu/kurose_ross/index.php)

Trace a conversation from application messages through reliable transport, routing, and link forwarding.

| Chapter | English | Lab |
| --- | --- | --- |
| 01 | [Packet Switching, Delay, and Throughput](./chapter-01/readme.en.md) | [JS](./chapter-01/src/demo.js) |
| 02 | [Application Layer: HTTP and Conditional Requests](./chapter-02/readme.en.md) | [JS](./chapter-02/src/demo.js) |
| 03 | [Transport Layer: Reliable Delivery and Sliding Windows](./chapter-03/readme.en.md) | [JS](./chapter-03/src/demo.js) |
| 04 | [Network Layer: IPv4 and Longest-Prefix Matching](./chapter-04/readme.en.md) | [JS](./chapter-04/src/demo.js) |
| 05 | [Link Layer: Switch Learning and Forwarding](./chapter-05/readme.en.md) | [JS](./chapter-05/src/demo.js) |

## Run

Run from this topic directory. No dependencies to install.

```sh
node chapter-01/src/demo.js
node --test
```

## Capstone

Trace one message from application to link, add a loss event, and identify which layer handles recovery and which does not.
