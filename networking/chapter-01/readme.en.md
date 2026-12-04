# 01 · Packet Switching, Delay, and Throughput

[简体中文](./readme.md) · [Textbook lectures](https://gaia.cs.umass.edu/kurose_ross/lectures.php) · [Source](./src/demo.js) · [Tests](./test/demo.test.js)

Start from end systems, packet switching, and protocol layering. End systems exchange messages, while intermediate nodes forward packets one hop at a time. Layers let applications operate without knowing each link technology: data is wrapped with control information on one side and interpreted layer by layer on the other. This lab observes one fixed path, not an entire protocol stack.

**Break down end-to-end delay.** Each hop can incur processing, queueing, transmission, and propagation delay. Transmission delay is the packet size divided by link rate: the time until the last bit is placed onto the link. Propagation delay is the time for a signal to travel across the link. These are not interchangeable. The simulation computes the last three terms and assumes zero processing time. Later packets can start transmitting before the first reaches its destination, so first-packet latency does not determine steady-state throughput.

**Read the trace.** The default path uses a 1000 bit/s link followed by a 2000 bit/s link. The first 1000-bit packet takes 2 seconds; subsequent arrivals are 1 second apart, matching the bottleneck's output rate. Inspect each hop's `queued` field to see where the wait occurs.

**Change the model.** Swap the two rates. Predict the first packet's arrival time, the spacing between later arrivals, and the queue location. Then release packets 2 seconds apart and explain why achieved throughput falls below the bottleneck rate.

**Scope.** Fixed one-way path, FIFO, store-and-forward packet switching, unbounded buffers, no competing flows, and no loss. This model does not predict the bandwidth you will get on the public Internet.

## Run from this chapter directory

```sh
node src/demo.js
node --test
```
