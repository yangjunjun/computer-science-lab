# 4.1.1 求值器的核心

[English](./readme.en.md) · [学习目录](../readme.md) · [教材原文](https://sourceacademy.org/sicpjs/4.1.1) · [静态对照版](https://sicp.sourceacademy.org/chapters/4.1.1.html)

## 先预测

```js
const x = 10;
const f = y => x + y;
const run = x => false ? f(missing) : f(2);

run(99);
```

**最后一行是得到 `12`、`101`，还是报 `missing` 未定义？** 先写下你的预测和理由，再展开。

<details>
<summary>展开答案与解释</summary>

## 答案：12

| 步骤 | 负责的部分 | 发生了什么 |
| --- | --- | --- |
| 1 | `evaluate` | 求值 `f` 的箭头函数时，只创建闭包。它记住定义处的环境，此时不执行 `x + y`。 |
| 2 | `apply` | 调用 `run(99)` 时建立参数帧，绑定 `x = 99`，然后把函数体交回 `evaluate`。 |
| 3 | `evaluate` | 条件为 `false`，只求值 `f(2)`。整个 `f(missing)` 分支被跳过。 |
| 4 | `apply` → `evaluate` | 调用 `f`，建立 `y = 2` 的新帧，父环境是 `f` 定义时记住的环境，不是调用者 `run` 的参数帧。因此 `x` 解析为 `10`，结果是 `12`。 |

**关键区别：** 条件只求值选中的分支；但一旦选中的是普通函数调用，函数表达式与实参表达式就必须先求值，`apply` 接到的是函数和值，不是待执行的实参 AST。把条件改成 `true`，求值器会在进入 `f` 之前因查找 `missing` 失败而报错。

**这在教材里怎么实现？** `evaluate` 根据语法节点类型分派：字面量返回值，名字查环境，条件按选择规则执行。教材把运算符组合转成普通调用；本例也把 `x + y` 当作对原语 `+` 的调用。到了 `apply`，原语交给宿主 JavaScript，复合函数扩展闭包环境，再回到 `evaluate` 执行函数体。教材还处理语句序列、块、声明、赋值和显式 `return`；这个实验只演示上述核心循环及表达式体，不实现完整解释器。

</details>

## 本地验证

在仓库根目录运行，使用 Node.js 20+，无需安装依赖。

```sh
node sicp-new/4.1.1/src/demo.js
node --test sicp-new/4.1.1/test/demo.test.js
```

[源码](./src/demo.js)使用手写 AST，不依赖 Source Academy 全局函数，也没有调用 JS 内置的 `eval`。[测试](./test/demo.test.js)分别验证了词法作用域、只求值选中分支以及急切求值参数。
