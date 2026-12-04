# 第 3 章：AST 求值与环境

[English](./readme.en.md) · [参考阅读](https://craftinginterpreters.com/evaluating-expressions.html)

树遍历解释器直接解释每种 AST 节点。它在运行时维护绑定环境，而不是把名字提前换成某个数。

## 核心概念

- **派发。** 数字返回自身的值；二元表达式先求左右子树，再应用运算符；查找名字由环境负责。
- **环境链。** 先查当前帧，再沿外层链接查找；内层同名绑定只遮蔽外层，不覆盖它。
- **语言自己的语义。** 除零抛出错误，不沿用 JavaScript 的无穷大结果。声明从上到下求值，引用尚未定义的名字会失败。

## 示例与范围

`let price = 8; let count = 3; price * count - 2` 输出 `22`。先改成 `let count = price - 5;`，再交换两条声明，观察为什么只有一种顺序可执行。

本章仅执行数字、名字、运算与顶层声明；函数节点先由解析器识别，到下一章才有执行语义。

在本章目录，用 Node.js 20+ 运行 [示例](./src/demo.js) 和 [测试](./test/demo.test.js)，无需依赖：

```sh
node src/demo.js
node --test test/demo.test.js
```

## 练习

用访问日志记录每个名字在哪个帧命中。构造内外帧都含 `a`、只在外帧有 `b` 的例子，并验证输出不会把遮蔽误当赋值。
