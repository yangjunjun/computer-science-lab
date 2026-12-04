# 05 同余、最大公因数与模逆

[English](./readme.en.md) · [主题目录](../readme.md) · [参考资料](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/)

## 核心模型

同余表示两个整数的差被模数整除。扩展欧几里得算法不只求 gcd，还给出 Bézout 系数；若 gcd(a,m)=1，就可由系数构造 a 在模 m 下的乘法逆元。

## 动手实验

读 [JavaScript 源码](./src/demo.js) 和 [测试](./test/demo.test.js)。在本章目录执行：

```sh
node src/demo.js
node --test test/demo.test.js
```

练习只处理 BigInt 整数与大于 1 的正模数；输出代表元归一化到 [0,m)。它是算术模型，不是加密实现。

## 改一改

比较 3 mod 14 和 6 mod 14 的逆元。用公因数解释第二种情况为何不可能，而不只靠枚举。
