# 03 一致性、分区与法定人数

[English](./readme.en.md) · [主题目录](../readme.md) · [参考资料](https://dataintensive.net/)

## 核心模型

当读向 R 个副本询问、一次写入由 W 个副本确认，而 R+W>N 时，两个集合一定相交。这是集合结论，不等于一个系统已经实现线性一致性：版本、失败写、重配置与并发仍要通过协议处理。

## 动手实验

读 [JavaScript 源码](./src/demo.js) 和 [测试](./test/demo.test.js)。在本章目录执行：

```sh
node src/demo.js
node --test test/demo.test.js
```

实验穷举小整数集合，生成不相交反例。把 W 或 R 调高会减少允许成功的故障情形。本代码不发送任何消息。

## 改一改

取 N=5，比较 R=2,W=3 与 R=3,W=3。若只连得到两台机器，哪种读可以满足人数要求？哪种写？
