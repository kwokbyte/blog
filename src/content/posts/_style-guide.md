# 🎨 kwokbyte 博客终端风格排版指南

## 核心理念

用程序员熟悉的终端命令风格来包装博客内容，让排版充满技术感。

---

## 📝 常用命令模板

### 1. 标题/开篇
```markdown
```bash
$ echo "标题文本"
标题文本
```
```

### 2. 章节开篇
```markdown
```bash
$ cat ~/blog/filename.md
```
```

### 3. 列表/目录结构
```markdown
```bash
$ tree ~/blog/categories/
~/blog/categories/
├── 分类1
├── 分类2
└── 分类3
```
```

### 4. 表格前的提示
```markdown
```bash
$ cat ~/data/config.json
```

| 列1 | 列2 |
|-----|-----|
| ... | ... |
```

### 5. 作者信息
```markdown
```bash
$ cat ~/.profile
```

这里写作者介绍...
```

### 6. 联系方式
```markdown
```bash
$ grep "contact" ~/.profile
```

- **GitHub**: ...
- **Email**: ...
```

### 7. 代码演示
```markdown
```bash
$ git init
Initialized empty Git repository...
```
```

### 8. 彩蛋结尾（可选）
```markdown
```bash
$ cowsay "结束语"
 _________________
< 结束语          >
 -----------------
        \   ^__^
         \  (oo)\_______
            (__)\       )\/\
                ||----w |
                ||     ||
```
```

---

## 🎯 标准文章结构模板

```markdown
---
title: "文章标题"
description: "文章简短描述"
pubDatetime: 2026-06-17
tags:
  - 标签1
  - 标签2
---

```bash
$ echo "文章标题或主题"
文章标题或主题
```

简短的开篇引言...

---

## 章节一

```bash
$ cat ~/path/to/file
```

章节内容...

| 表头1 | 表头2 |
|-------|-------|
| 数据1 | 数据2 |

---

## 章节二

```bash
$ tree ~/directory/
~/directory/
├── item1
└── item2
```

列表说明...

---

```bash
$ echo "结束语"
结束语
```
```

---

## 💡 使用技巧

1. **保持简洁** - 不要滥用命令，每个大章节 1-2 个命令装饰即可
2. **命令语义化** - 命令名要和内容相关（`cat` 读内容，`tree` 展示结构，`grep` 筛选信息）
3. **一致性** - 整篇文章保持统一的风格
4. **Emoji 点缀** - 在章节标题前适当使用 🚀 📝 💡 等 emoji 增加活力
5. **分隔线** - 用 `---` 分隔主要章节，增加呼吸感

---

## 📚 命令与用途对照表

| 命令 | 适用场景 | 示例 |
|------|----------|------|
| `echo` | 开篇标题、强调语、结束语 | `echo "Hello, World!"` |
| `cat` | 查看配置、动机、说明文档 | `cat ~/.profile` |
| `tree` | 展示分类、结构、目录 | `tree ~/blog/categories/` |
| `grep` | 筛选特定信息（联系方式） | `grep "contact"` |
| `git` | 初始化、版本、变更记录 | `git init ~/blog` |
| `whoami` | 自我介绍 | `whoami` |
| `cowsay` | 彩蛋、趣味结尾 | `cowsay "Bye!"` |
