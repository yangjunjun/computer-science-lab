# 01. CPU Scheduling: FIFO and Round Robin

[简体中文](./readme.md) · [OSTEP reading](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf)

## Key ideas

- Response time is first dispatch minus arrival; turnaround time is completion minus arrival. One metric cannot stand in for the other.
- FIFO runs the head job to completion. Round robin (RR) runs the head job for at most one quantum and requeues it if unfinished. In this model a job arriving exactly at the slice boundary enters the queue before the preempted job.
- The three sample jobs arrive together with bursts of 8, 4, and 2. Mean response is 20/3 for FIFO and 2 for RR with quantum 2. Both finish the batch at time 14, yielding the same batch throughput, 3/14.

## Model limits

One CPU, one CPU burst per job, and no I/O or switching overhead. Keep simulated times in the JavaScript safe integer range. This is not a real OS scheduler.

## Exercise

Change C’s arrival to 3. Draw both timelines before computing each job’s response time. Then add one unit of cost for switches between different jobs and check whether the throughput equality survives.

## Run

[Demo source](./src/demo.js) · [Tests](./test/demo.test.js)

From this chapter directory, with Node.js 20+ and no dependencies:

```sh
node src/demo.js
node --test
```
