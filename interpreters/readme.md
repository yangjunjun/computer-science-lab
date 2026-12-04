# 解释器

[English](./readme.en.md) · [返回仓库首页](../readme.md) · [主参考资料](https://craftinginterpreters.com/)

从字符到 token、AST、闭包，再到字节码与虚拟机。

| 章 | 简体中文 | 本地实验 |
| --- | --- | --- |
| 01 | [词法扫描](./chapter-01/readme.md) | [JS](./chapter-01/src/demo.js) |
| 02 | [语法分析与 AST](./chapter-02/readme.md) | [JS](./chapter-02/src/demo.js) |
| 03 | [AST 求值与环境](./chapter-03/readme.md) | [JS](./chapter-03/src/demo.js) |
| 04 | [函数、调用与闭包](./chapter-04/readme.md) | [JS](./chapter-04/src/demo.js) |
| 05 | [字节码与栈式虚拟机](./chapter-05/readme.md) | [JS](./chapter-05/src/demo.js) |

## 运行

从本主题目录运行。无需安装依赖。

```sh
node chapter-01/src/demo.js
node --test
```

## 小项目

增加一种表达式，说明它改变了哪几个层次。让 AST 求值器与 VM 在两者共同支持的输入上互相校验。
