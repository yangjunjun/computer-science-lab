# 02 关系、偏序与依赖图

[English](./readme.en.md) · [主题目录](../readme.md) · [参考资料](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/)

## 核心模型

关系是一组有序对。依赖图的边是直接约束，可达性才把间接依赖纳入比较；在有向无环图上，自反可达关系构成偏序。拓扑排序是与偏序相容的一种线性顺序，不一定唯一。

## 动手实验

读 [JavaScript 源码](./src/demo.js) 和 [测试](./test/demo.test.js)。在本章目录执行：

```sh
node src/demo.js
node --test test/demo.test.js
```

实验通过入度维护可选集合：每次只能拿走无剩余前置约束的节点。用有限图，不含动态添加依赖。

## 改一改

让 test 同时依赖 build 与 lint。构造两种不同但都合法的执行顺序，再加一条边让其中一种失效。
