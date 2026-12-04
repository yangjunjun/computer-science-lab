# 分布式系统

[English](./readme.en.md) · [返回仓库首页](../readme.md) · [主参考资料](https://dataintensive.net/)

研究没有全局时钟、网络不可靠时，复制、共识和分片能提供什么保证。

| 章 | 简体中文 | 本地实验 |
| --- | --- | --- |
| 01 | [逻辑时钟与因果顺序](./chapter-01/readme.md) | [JS](./chapter-01/src/demo.js) |
| 02 | [主从复制与日志前缀](./chapter-02/readme.md) | [JS](./chapter-02/src/demo.js) |
| 03 | [一致性、分区与法定人数](./chapter-03/readme.md) | [JS](./chapter-03/src/demo.js) |
| 04 | [共识：任期与多数派选举](./chapter-04/readme.md) | [JS](./chapter-04/src/demo.js) |
| 05 | [分片与一致性哈希](./chapter-05/readme.md) | [JS](./chapter-05/src/demo.js) |

## 运行

从本主题目录运行。无需安装依赖。

```sh
node chapter-01/src/demo.js
node --test
```

## 小项目

模拟五副本网络分区，对比强制多数派与允许任意副本写入时的读写行为。
