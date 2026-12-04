# 计算机网络

[English](./readme.en.md) · [返回仓库首页](../readme.md) · [主参考资料](https://gaia.cs.umass.edu/kurose_ross/index.php)

从应用消息到可靠传输、路由和链路转发，追踪一次通信的完整路径。

| 章 | 简体中文 | 本地实验 |
| --- | --- | --- |
| 01 | [分组交换、时延与吞吐量](./chapter-01/readme.md) | [JS](./chapter-01/src/demo.js) |
| 02 | [应用层：HTTP 与条件请求](./chapter-02/readme.md) | [JS](./chapter-02/src/demo.js) |
| 03 | [传输层：可靠交付与滑动窗口](./chapter-03/readme.md) | [JS](./chapter-03/src/demo.js) |
| 04 | [网络层：IPv4 与最长前缀匹配](./chapter-04/readme.md) | [JS](./chapter-04/src/demo.js) |
| 05 | [链路层：交换机如何学习和转发](./chapter-05/readme.md) | [JS](./chapter-05/src/demo.js) |

## 运行

从本主题目录运行。无需安装依赖。

```sh
node chapter-01/src/demo.js
node --test
```

## 小项目

画出从应用到链路的一条消息路径，加入一个丢包事件，指出哪层负责恢复、哪层不负责。
