# 04. 文件、目录与打开文件

[English](./readme.en.md) · [教材原文（OSTEP）](https://pages.cs.wisc.edu/~remzi/OSTEP/file-implementation.pdf) · [OSTEP：文件与目录](https://pages.cs.wisc.edu/~remzi/OSTEP/file-intro.pdf)

## 要点

- 目录项从名字指向 inode；inode 表示文件身份和元数据。硬链接增加目录项，不复制文件，也不同于保存目标路径的符号链接。
- 打开文件后，程序用文件描述符访问打开对象。两个独立的 open 各自维护读取偏移；此次实验按字节而非字符推进偏移。
- 删除目录项并不意味着数据马上消失：当最后一个硬链接和最后一个打开引用都离开时，模型才回收 inode。

## 模型边界

只有一个内存中的平面目录，内容存为 Buffer。不模拟路径遍历、权限、数据块分配、缓存、设备 I/O、dup/fork 的共享偏移，或真正的持久化。

## 练习

先创建两个硬链接并打开两次；删除两个名字，再用两个文件描述符交错读取、关闭。为「第一个 close 不会回收 inode」写测试。

## 运行

[示例源码](./src/demo.js) · [测试](./test/demo.test.js)

在本章目录中执行，需 Node.js 20+，无需安装依赖。

```sh
node src/demo.js
node --test
```
