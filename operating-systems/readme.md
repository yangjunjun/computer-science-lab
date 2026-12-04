# 操作系统

[English](./readme.en.md) · [返回仓库首页](../readme.md) · [主参考资料](https://pages.cs.wisc.edu/~remzi/OSTEP/)

用虚拟化、并发与持久化三个视角解释系统行为。

| 章 | 简体中文 | 本地实验 |
| --- | --- | --- |
| 01 | [CPU 调度：FIFO 与时间片轮转](./chapter-01/readme.md) | [JS](./chapter-01/src/demo.js) |
| 02 | [分页、地址转换与 TLB](./chapter-02/readme.md) | [JS](./chapter-02/src/demo.js) |
| 03 | [并发、竞态与互斥](./chapter-03/readme.md) | [JS](./chapter-03/src/demo.js) |
| 04 | [文件、目录与打开文件](./chapter-04/readme.md) | [JS](./chapter-04/src/demo.js) |
| 05 | [崩溃一致性、日志与恢复](./chapter-05/readme.md) | [JS](./chapter-05/src/demo.js) |

## 运行

从本主题目录运行。无需安装依赖。

```sh
node chapter-01/src/demo.js
node --test
```

## 小项目

写一条事件轨迹，复现一次丢失更新，再给修正的版本写一个会在回归时失败的测试。
