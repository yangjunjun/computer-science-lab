# 03 计数、组合数与递推

[English](./readme.en.md) · [主题目录](../readme.md) · [参考资料](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/)

## 核心模型

区分排列和组合：当选出的集合相同，是否把顺序不同算作不同结果？固定一个元素，把所有 k 元子集分成选它和不选它两类，便得到 Pascal 递推。

## 动手实验

读 [JavaScript 源码](./src/demo.js) 和 [测试](./test/demo.test.js)。在本章目录执行：

```sh
node src/demo.js
node --test test/demo.test.js
```

实验只保留上一行信息，以逆序更新数组，防止覆盖还没有使用的旧状态。返回 BigInt；不用于枚举实际子集。

## 改一改

把内层循环改为正序。找出最小的 n、k 反例，并指出哪一项被重复使用。
