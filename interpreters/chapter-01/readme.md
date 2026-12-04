# 第 1 章：词法扫描

[English](./readme.en.md) · [参考阅读](https://craftinginterpreters.com/scanning.html)

词法扫描器把一个字符序列切成对语法分析有意义的 token。它回答「这是一个数字还是名字」，而不判断这行程序整体是否符合文法。

## 核心概念

- **Token 类型、原始文本和值。** `12.50` 的原始文本保留末尾的 0，数值则是 `12.5`；不同消费者可以选择需要的字段。
- **最长匹配与关键字。** 先读完整标识符再查关键字表，所以 `letter` 是标识符而不是 `let` 加 `ter`。
- **位置与结束符。** 记录从零开始的半开区间 `[start, end)`（UTF-16 偏移）；EOF 让后续语法分析有明确的停止标记。

## 示例与范围

示例 `let net = revenue - 2.5;` 会产生关键字、名称、分隔符和数值；减号单独成 token，并不归入 `2.5`。

支持 ASCII 名称、简单十进制数和所需标点；不支持注释、字符串、指数记法或 Unicode 标识符。

在本章目录，用 Node.js 20+ 运行 [示例](./src/demo.js) 和 [测试](./test/demo.test.js)，无需依赖：

```sh
node src/demo.js
node --test test/demo.test.js
```

## 练习

支持 `//` 注释但保留 `/` 除法。增加 `8 / 2 // note\n` 测试：确认第二对斜杠后的文本被跳过，且 EOF 偏移仍是源文本总长度。
