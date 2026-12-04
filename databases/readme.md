# 数据库

[English](./readme.en.md) · [返回仓库首页](../readme.md) · [主参考资料](https://15445.courses.cs.cmu.edu/fall2025/)

由查询、索引和页布局连接到隔离与恢复，观察同一条写入的不同保证。

| 章 | 简体中文 | 本地实验 |
| --- | --- | --- |
| 01 | [关系运算](./chapter-01/readme.md) | [JS](./chapter-01/src/demo.js) |
| 02 | [索引与查询计划](./chapter-02/readme.md) | [JS](./chapter-02/src/demo.js) |
| 03 | [页与记录布局](./chapter-03/readme.md) | [JS](./chapter-03/src/demo.js) |
| 04 | [事务与隔离](./chapter-04/readme.md) | [JS](./chapter-04/src/demo.js) |
| 05 | [持久性与恢复](./chapter-05/readme.md) | [JS](./chapter-05/src/demo.js) |

## 运行

从本主题目录运行。无需安装依赖。

```sh
node chapter-01/src/demo.js
node --test
```

## 小项目

为同一查询比较全表扫描和索引路径，随后模拟崩溃，说明哪些写入仍应可见。
