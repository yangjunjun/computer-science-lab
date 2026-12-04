# 01 逻辑时钟与因果顺序

[English](./readme.en.md) · [主题目录](../readme.md) · [参考资料](https://dataintensive.net/)

## 核心模型

分布式进程没有共享的事件顺序。Lamport 时钟保证：若 A 在因果上先于 B，则 L(A) < L(B)；反过来不成立。进程本地事件加一，收到消息时取本地与消息值的最大值再加一。

## 动手实验

读 [JavaScript 源码](./src/demo.js) 和 [测试](./test/demo.test.js)。在本章目录执行：

```sh
node src/demo.js
node --test test/demo.test.js
```

示例手工安排事件，没有物理时间、消息调度器或重试。标量时间戳不够用来识别所有并发关系。

## 改一改

构造两个时间戳不同但没交换任何消息的事件。再发送一条消息，哪一对事件这时有了因果关系？
