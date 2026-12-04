# [Teach Yourself Computer Science（自学计算机科学）](https://teachyourselfcs.com/?utm_source=chatgpt.com)

[English](./readme.en.md)

## 自学主题目录

以 SICP JS 为起点，其余八个主题各设五个实验章节。每章有中英文笔记、可运行实验和测试；章节按学习顺序编排，不是对参考教材全部章节的逐章翻译。实验统一用原生 JavaScript 和 Node.js 20+，不用安装依赖。

| 主题 | 中文 | English |
| --- | --- | --- |
| SICP JavaScript | [笔记](./sicp/readme.md) | [Notes](./sicp/readme.en.md) |
| 计算机数学 | [笔记](./mathematics/readme.md) | [Notes](./mathematics/readme.en.md) |
| 算法与数据结构 | [笔记](./algorithms/readme.md) | [Notes](./algorithms/readme.en.md) |
| 解释器 | [笔记](./interpreters/readme.md) | [Notes](./interpreters/readme.en.md) |
| 计算机体系结构 | [笔记](./computer-architecture/readme.md) | [Notes](./computer-architecture/readme.en.md) |
| 操作系统 | [笔记](./operating-systems/readme.md) | [Notes](./operating-systems/readme.en.md) |
| 计算机网络 | [笔记](./networking/readme.md) | [Notes](./networking/readme.en.md) |
| 数据库 | [笔记](./databases/readme.md) | [Notes](./databases/readme.en.md) |
| 分布式系统 | [笔记](./distributed-systems/readme.md) | [Notes](./distributed-systems/readme.en.md) |

从仓库根目录运行 `npm test` 可验证全部实验；运行单个例子，例如 `node operating-systems/chapter-01/src/demo.js`。先预测结果，再运行；改一个假设，用测试检验模型。

ref: https://chatgpt.com/share/6b06585b-5a24-83ee-9192-0755fc8cb2bc

希望进一步理解计算机底层原理的开发者，这条路线比继续学习各种新的开发框架更有长期价值。

核心目标不是教你如何使用某种技术，而是帮助你建立完整的计算机科学知识体系，从一个能够使用技术的工程师，逐渐成为能够理解技术原理、分析技术边界、设计复杂系统的工程师。

## **一、这套学习路线的质量怎么样？**

我看了网站的完整课程安排。它的定位非常明确：面向已经具备编程能力，但缺少系统性计算机科学教育的开发者。

网站在 2020 年 5 月进行过一次大规模更新，包含九门核心课程，建议每门投入 100–200 小时。它并不要求严格按照顺序学习。


| 学科       | 核心教材                             | 对你的重要性 |
| -------- | -------------------------------- | ------ |
| 编程原理     | SICP                             | 极高     |
| 计算机体系结构  | CSAPP（深入理解计算机系统）                 | 极高     |
| 算法与数据结构  | The Algorithm Design Manual      | 高      |
| 计算机数学    | Mathematics for Computer Science | 极高     |
| 操作系统     | OSTEP                            | 极高     |
| 计算机网络    | 计算机网络：自顶向下方法                     | 极高     |
| 数据库      | Readings in Database Systems     | 极高     |
| 编程语言与编译器 | Crafting Interpreters            | 极高     |
| 分布式系统    | DDIA（数据密集型应用系统设计）                | 极高     |

这套课程最大的优点是克制，没有堆砌几百门课程，而是围绕计算机科学中相对稳定、具有长期价值的知识展开。

即使未来 AI 能够承担绝大部分常规代码编写工作，这些知识仍然具有价值，因为系统设计、正确性验证、性能分析、故障排查都需要对底层原理的理解。

## **二、为什么这套路线特别适合你？**

结合你最近研究的技术问题，你实际上已经在主动向计算机科学的核心领域深入。

| 你最近研究的问题              | 对应的计算机科学领域   |
| --------------------- | ------------ |
| 牛顿法求平方根               | 数值计算         |
| Ackermann 函数          | 递归、计算理论      |
| SICP 找零问题             | 树形递归、算法复杂度   |
| JavaScript 作用域与闭包     | 编程语言理论       |
| 手动实现 Promise          | 并发模型、程序抽象    |
| 异步互斥锁                 | 并发控制         |
| JavaScript Event Loop | 运行时、任务调度     |
| HTTP/2 二进制消息          | 计算机网络        |
| TCP 字节传输              | 网络协议         |
| Java 线程池              | 操作系统、并发编程    |
| SQL 编辑器               | 编译原理         |
| 数据仓库                  | 数据库系统、分布式系统  |
| AI Agent 执行引擎         | 状态机、并发、分布式系统 |

你此前的学习比较偏向问题驱动：遇到一个感兴趣的问题，就深入研究其原理。

现在可以保留这种学习方式，同时用 Teach Yourself CS 将这些分散的知识组织成一个完整体系。

## **三、我建议你采用的学习路线**

不必完全照搬网站的顺序。我建议根据你的技术背景，将九门课程重新组织成五个阶段。

计算机科学学习路线 · 建议 18–24 个月

#### **01**

**计算思维与数学**

3–4 个月

SICP

离散数学

抽象、递归、数学证明、计算模型

#### **02**

**算法与语言原理**

3–4 个月

数据结构与算法

编译原理

问题求解、解释器、AST、语言设计

#### **03**

**计算机底层系统**

4–5 个月

计算机体系结构

操作系统

CPU、内存、进程、线程、虚拟内存

#### **04**

**网络与数据系统**

4–5 个月

计算机网络

数据库

协议、存储引擎、事务、查询优化

#### **05**

**复杂系统设计**

3–4 个月

分布式系统

一致性、容错、复制、共识算法

这个顺序是针对你的个人调整，而不是网站的原始安排。数学与 SICP 可以并行学习，其他学科也不需要完全学完一门才开始下一门。

## **四、第一阶段：认真学习 SICP**

你现在已经开始阅读 SICP JavaScript 版本，我建议继续读下去。

官方学习资源：

- [SICP JavaScript 交互式电子书](https://sourceacademy.org/sicpjs/?utm_source=chatgpt.com)
- [Scheme / JavaScript 对照版本](https://sicp.sourceacademy.org/?utm_source=chatgpt.com)
- Source Academy 学习资源

JavaScript 版是正式改编的教材，并非简单地将 Scheme 代码翻译为 JavaScript，非常适合你的技术背景。

[image](https://www.google.com/s2/favicons?domain=https://sourceacademy.org\&sz=32)

sourceacademy.org+1



### **SICP 的五个章节**

## **1**

**使用函数构建抽象**

Building Abstractions with Functions

递归、迭代、高阶函数、过程抽象、计算复杂度

优先精读

## **2**

**使用数据构建抽象**

Building Abstractions with Data

数据抽象、序对、树、符号数据、通用操作

优先精读

## **3**

**模块化、对象与状态**

Modularity, Objects, and State

赋值、环境模型、可变状态、并发、流

优先精读

## **4**

**元语言抽象**

Metalinguistic Abstraction

求值器、解释器、惰性求值、非确定性计算

深入学习

## **5**

**寄存器机器上的计算**

Computing with Register Machines

寄存器、机器指令、求值器底层实现、编译

进阶学习

原网站建议至少完成前三章，但考虑到你对 JavaScript 执行机制、代码编辑器和语言工具的兴趣，我建议五章全部学习，尤其是第四章。

第四章会帮助你从**使用一门编程语言**过渡到**理解如何实现一门编程语言**。

## **五、每门课程都配一个工程项目**

我不建议你单纯通过阅读教材和观看视频来学习。你的优势在于已经有工程实现能力，可以将理论知识直接转化为实际项目。

| 课程      | 配套实践项目                     |
| ------- | -------------------------- |
| SICP    | 递归与程序执行可视化工具               |
| 离散数学    | 集合、关系、逻辑推理交互实验室            |
| 数据结构与算法 | 算法执行过程可视化工具                |
| 编译原理    | 从零实现一个 Mini JavaScript 解释器 |
| 计算机体系结构 | 实现一个虚拟 CPU 和指令集            |
| 操作系统    | 实现进程调度与虚拟内存模拟器             |
| 计算机网络   | 基于 TCP 实现简易 HTTP Server    |
| 数据库     | 实现简易 SQL 数据库引擎             |
| 分布式系统   | 实现基于 Raft 的分布式 KV Store    |

这些项目最终可以组织成一个 GitHub 仓库，例如：

```
computer-science-lab/
├── sicp/
├── mathematics/
├── algorithms/
├── interpreters/
├── computer-architecture/
├── operating-systems/
├── networking/
├── databases/
└── distributed-systems/
```

其中 Web 可视化使用 Vue + TypeScript，底层实验逐步引入 C、Java 等语言。不需要强行使用 JavaScript 实现所有内容，例如学习内存管理时，C 语言更合适。

## **六、需要投入多少时间？**

网站建议的总学习量是 900–1800 小时。可以根据自己的时间调整。

### **学习周期估算**

每天学习时间

## **2 小时**

0.5h

2h

4h

每周学习天数

5 天6 天7 天

每年学习时间

# **728 小时**

完成全部课程

# **1.2–2.5 年**

基础学习（900 小时）

15 个月

深入学习（1350 小时）

23 个月

完整深入学习（1800 小时）

30 个月

按全年持续学习估算，不包含额外的大型项目开发时间。

建议每天安排：

| 学习内容     | 时间    |
| -------- | ----- |
| 阅读英文原版教材 | 30 分钟 |
| 理解概念与推导  | 30 分钟 |
| 编程练习与实验  | 45 分钟 |
| 整理笔记     | 15 分钟 |

阅读英文原版教材，还可以同步提高你的技术英语水平。

## **七、这套课程有什么不足？**

虽然这套路线很好，但它并不等同于完整的计算机科学本科教育，而且偏重计算机系统方向。

后续可以补充以下领域：

- **计算理论**：自动机、形式语言、图灵机、可计算性、P/NP 问题。
- **数值分析**：浮点数误差、数值稳定性、迭代收敛。
- **信息论**：信息熵、编码、压缩。
- **人工智能与机器学习**：线性代数、概率统计、优化理论。
- **计算机安全**：密码学、系统安全、网络安全。

不过，现阶段没有必要扩大范围。先建立核心知识体系比不断收集学习资料更重要。

## **八、如何判断自己真正学会了？**

我建议每一个知识点都通过四个层次来检验。

L1 **Understand · 理解**

能够用自己的语言解释什么是递归。

L2 **Analyze · 分析**

能够分析递归过程的时间与空间复杂度。

L3 **Implement · 实现**

能够独立编写递归算法，并将其改写为迭代算法。

L4 **Apply · 应用**

能够判断实际工程问题是否适合使用递归，以及为什么。

不要以读完多少页、看完多少视频作为主要的学习成果，而要以自己能够独立解释、推导、实现和应用多少概念作为衡量标准。

**总的来说，我建议你把 Teach Yourself CS 作为未来两到三年的主线学习计划，将 Vue、NestJS、AI Agent 等具体技术作为工程实践的支线。**

现在就从 SICP 开始，不必急于学习下一门课程。这本书值得慢慢读，遇到牛顿法、Ackermann 函数、树形递归等不容易理解的内容时，多花几天深入研究也是有价值的。