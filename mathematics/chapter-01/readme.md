# 01 循环不变量与归纳

[English](./readme.en.md) · [主题目录](../readme.md) · [参考资料](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/)

## 核心模型

把正确性拆成初始化、保持和终止。对已处理的前 k 个元素，累加器等于它们的数学和；从 k 到 k+1 的状态更新就是归纳步骤。

## 动手实验

读 [JavaScript 源码](./src/demo.js) 和 [测试](./test/demo.test.js)。在本章目录执行：

```sh
node src/demo.js
node --test test/demo.test.js
```

示例用 BigInt 跟踪每一步，避免整数精度丢失。轨迹能找到具体反例，但有限测试不能替代对任意长度的证明。

## 改一改

把初始值从 0n 改为 1n。第一个失败的断言应该在初始化、保持还是终止？如果规格改为「总和加一」呢？
