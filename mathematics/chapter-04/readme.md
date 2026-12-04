# 04 条件概率与贝叶斯公式

[English](./readme.en.md) · [主题目录](../readme.md) · [参考资料](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/)

## 核心模型

条件概率是在一个缩小后的样本空间里重新归一化。P(阳性 | 有病) 与 P(有病 | 阳性) 的分母不同；基准率低时，即使灵敏度高，假阳性也可能超过真阳性。

## 动手实验

读 [JavaScript 源码](./src/demo.js) 和 [测试](./test/demo.test.js)。在本章目录执行：

```sh
node src/demo.js
node --test test/demo.test.js
```

示例用 2×2 计数表，不假定相互独立，也不估计现实参数。若观察事件计数是零，条件概率未定义。

## 改一改

在总样本数固定时降低患病比例，但保持两组各自阳性率。阳性后的条件概率向哪个方向变？这是数学用例，不是医疗预测。
