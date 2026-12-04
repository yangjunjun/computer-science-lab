# 第 5 章：字节码与栈式虚拟机

[English](./readme.en.md) · [参考阅读](https://craftinginterpreters.com/a-virtual-machine.html)

把程序转成线性指令序列后，执行器不再递归访问 AST；程序计数器和操作数栈就足以驱动这个算术子集。

## 核心概念

- **编译是转换，不是执行。** 先编译两个操作数，再生成 `BINARY`；执行到运算指令时，两个数已经在栈上。
- **栈效果。** `PUSH`、`LOAD` 各增加一项，`DEFINE` 消费一项；二元运算弹出右操作数再弹出左操作数，最终压回一项。
- **差分测试。** 同一算术程序既可交给树遍历解释器，也可交给编译器 + VM。比如减法和除法能揭示意外的操作数反转。

## 示例与范围

`let x = 8; (x - 2) * 3` 打印指令表和结果 `18`。追踪第一条 `BINARY -` 前的栈 `[8, 2]`，以及操作后的栈 `[6]`。

指令是 JavaScript 对象而非真正的紧凑字节数组。VM 拒绝函数 AST；不实现跳转、函数调用帧、upvalue 或垃圾回收。

在本章目录，用 Node.js 20+ 运行 [示例](./src/demo.js) 和 [测试](./test/demo.test.js)，无需依赖：

```sh
node src/demo.js
node --test test/demo.test.js
```

## 练习

为 VM 增加一个每步输出 `{ pc, op, stack }` 的可选跟踪函数。快照必须复制栈；加测试证明后续步骤不会改变较早记录的状态。
