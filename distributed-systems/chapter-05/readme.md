# 05 分片与一致性哈希

[English](./readme.en.md) · [主题目录](../readme.md) · [参考资料](https://dataintensive.net/)

## 核心模型

按 key 分片可以把容量和负载分散到多台机器。用 hash(key) % N 时，节点数变化会重新映射大量键；哈希环把键交给顺时针首个虚拟节点，新增节点主要接收相邻区间。

## 动手实验

读 [JavaScript 源码](./src/demo.js) 和 [测试](./test/demo.test.js)。在本章目录执行：

```sh
node src/demo.js
node --test test/demo.test.js
```

本实验只计算映射，不迁移真实数据，也不处理复制、热键或故障。虚拟节点减小分布波动，不保证均匀；用确定的 hash 便于比较。

## 改一改

给三节点环加入第四个节点，记录十个键迁移前后的归属。用数百个键重复，再问：最忙的节点负载是多少，只有统计迁移比例够吗？
