# 计算机体系结构

[English](./readme.en.md) · [返回仓库首页](../readme.md) · [主参考资料](https://csapp.cs.cmu.edu/3e/home.html)

从位表示和指令出发，用流水线、缓存和局部性解释性能。

| 章 | 简体中文 | 本地实验 |
| --- | --- | --- |
| 01 | [位、整数与浮点数](./chapter-01/readme.md) | [JS](./chapter-01/src/demo.js) |
| 02 | [指令如何执行](./chapter-02/readme.md) | [JS](./chapter-02/src/demo.js) |
| 03 | [流水线与数据冒险](./chapter-03/readme.md) | [JS](./chapter-03/src/demo.js) |
| 04 | [内存层次与高速缓存](./chapter-04/readme.md) | [JS](./chapter-04/src/demo.js) |
| 05 | [局部性与性能模型](./chapter-05/readme.md) | [JS](./chapter-05/src/demo.js) |

## 运行

从本主题目录运行。无需安装依赖。

```sh
node chapter-01/src/demo.js
node --test
```

## 小项目

让相同行为分别用两种内存访问顺序实现，用模拟器解释为何缓存命中不同。
