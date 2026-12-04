# 02. 分页、地址转换与 TLB

[English](./readme.en.md) · [教材原文（OSTEP）](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf) · [OSTEP：TLB](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf)

## 要点

- 虚拟地址拆成虚拟页号（VPN）和页内偏移。页表把 VPN 映射到物理页框号（PFN）；物理地址 = PFN × 页大小 + 原偏移。
- TLB 缓存转换结果；TLB 未命中不等于缺页，因为页表中可能仍有有效的驻留映射。已缓存的地址也必须通过访问权限检查。
- 页大小是 256，虚拟地址 270 属于 VPN 1，偏移为 14。若映射到物理页框 7，地址就是 1806；对其只读页写入仍会失败。

## 模型边界

固定的单进程页表；TLB 使用软件模拟的精确 LRU。未驻留与从未映射统一报告为 not-present；没有缺页处理、页表多级结构、地址空间切换或硬件时延。

## 练习

将 TLB 容量设为 2，依次访问页 A、B、A、C、B。先记下每一步缓存顺序，再用代码检查命中结果。把最后一次访问改为写入只读页，解释权限错误和未命中为何可以同时发生。

## 运行

[示例源码](./src/demo.js) · [测试](./test/demo.test.js)

在本章目录中执行，需 Node.js 20+，无需安装依赖。

```sh
node src/demo.js
node --test
```
