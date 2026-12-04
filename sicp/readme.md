# SICP JS 学习笔记

[English](./readme.en.md)

这是 [Teach Yourself Computer Science](https://teachyourselfcs.com/#programming) 编程主题的学习实验。笔记以 [SICP JavaScript 版](https://sourceacademy.org/sicpjs/)为主线，可用 [SICP 对照版](https://sicp.sourceacademy.org/chapters/1.html) 检索小节。这里是独立总结和教学实现，不是教材翻译或完整习题答案。

| 章 | 中文 | English | 读完应能解释 |
| --- | --- | --- | --- |
| 01 | [用函数构建抽象](./chapter-01/readme.md) | [Chapter 1](./chapter-01/readme.en.md) | 递归写法与递归过程为什么不是一回事 |
| 02 | [用数据构建抽象](./chapter-02/readme.md) | [Chapter 2](./chapter-02/readme.en.md) | 同一接口怎样容纳不同的数据表示 |
| 03 | [模块化、对象与状态](./chapter-03/readme.md) | [Chapter 3](./chapter-03/readme.en.md) | 闭包为什么能保存状态，程序为何会受求值顺序影响 |
| 04 | [元语言抽象](./chapter-04/readme.md) | [Chapter 4](./chapter-04/readme.en.md) | 解释器如何定义求值、调用和搜索规则 |
| 05 | [用寄存器机器计算](./chapter-05/readme.md) | [Chapter 5](./chapter-05/readme.en.md) | 求值和编译怎样落到寄存器、栈与指令上 |

## 本地运行

需要 Node.js 20 或更新版本，无须安装依赖。每章的两个 README 都标明了对应教材小节、源码和示例运行命令。

```bash
cd sicp
npm test
```

`src/` 是可直接调用的教学实现，`test/` 用 Node 内置测试工具验证结果与边界。书里的 Source 运行环境提供 `pair`、`display` 等名字；本目录中的代码不依赖这些全局变量。它们有意简化部分教材系统；范围与限制写在对应章节。

建议读完一节先预测示例的输出，再运行；最后做一处小改动，检查哪些结论仍成立。

## 每章跑一个例子

这些命令也从 `sicp/` 执行。第 3、4、5 章可以连着看：同一个「程序怎么跑」的问题，分别用控制栈、求值器和寄存器机器来解释。

```bash
node chapter-01/src/processes.js
node chapter-02/src/2.3-symbolic-data.js
node chapter-03/src/cse-machine.js
node chapter-04/src/evaluator.js
node chapter-05/src/machine.js
```
