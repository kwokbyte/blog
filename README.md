# kwokbyte's Blog 🖥️

```bash
$ echo "Welcome to my tech blog!"
Welcome to my tech blog!
```

基于 [AstroPaper](https://github.com/satnaing/astro-paper) 主题构建的个人技术博客，采用终端命令行风格设计。

---

## ✨ 特性

| 特性              | 说明                           |
| ----------------- | ------------------------------ |
| ⚡ **极速性能**   | Astro 静态构建，几乎零加载时间 |
| 🌙 **明暗模式**   | 自动跟随系统，支持手动切换     |
| 🔍 **全站搜索**   | Pagefind 静态搜索              |
| 📱 **响应式设计** | 完美适配移动端到桌面端         |
| 📡 **RSS 订阅**   | 自动生成 RSS Feed              |
| 🎨 **终端风格**   | 独特的命令行技术美学           |

---

## 🚀 快速开始

### 环境要求

```bash
$ node --version
v20.0.0+

$ pnpm --version
8.0.0+
```

### 本地开发

```bash
# 安装依赖
$ pnpm install

# 启动开发服务器
$ pnpm dev
# 🚀 Local: http://localhost:4321

# 构建生产版本
$ pnpm build

# 预览构建结果
$ pnpm preview
```

---

## 📂 项目结构

```bash
$ tree -L 2 -I 'node_modules|dist'
.
├── public/                 # 静态资源
│   ├── favicon.svg
│   └── default-og.jpg
├── src/
│   ├── content/
│   │   ├── pages/         # 固定页面（About）
│   │   └── posts/         # 博客文章
│   ├── styles/            # 主题样式
│   ├── components/        # 组件
│   ├── layouts/           # 布局模板
│   ├── i18n/              # 国际化
│   └── utils/             # 工具函数
├── astro-paper.config.ts  # 博客配置文件 ⭐
└── astro.config.ts        # Astro 框架配置
```

---

## ✍️ 写文章

### 新建文章

在 `src/content/posts/` 下创建 `.md` 或 `.mdx` 文件：

```markdown
---
title: "文章标题"
description: "文章简短描述"
pubDatetime: 2026-06-17
tags:
  - 技术
  - Rust
featured: false
draft: false
---

文章内容开始...
```

### 风格指南

本博客采用终端命令行风格排版，参考 [写作风格指南](src/content/posts/_style-guide.md)。

常用命令模板：

```bash
$ echo "标题文本"        # 开篇标题
$ cat 文件路径           # 展示内容
$ tree 目录              # 展示结构
$ grep "关键词"          # 筛选信息
```

---

## ⚙️ 配置说明

主要配置在 `astro-paper.config.ts`：

```typescript
site: {
  url: "https://你的域名",
  title: "博客标题",
  description: "博客描述",
  author: "你的名字",
  profile: "你的个人主页",
  timezone: "Asia/Shanghai",
}
```

---

## 📦 部署

推荐使用 [Vercel](https://vercel.com) 或 [Cloudflare Pages](https://pages.cloudflare.com/) 部署：

```bash
# 连接 GitHub 仓库后自动部署
# 无需额外配置，推送代码即自动构建
```

---

## 🔄 同步上游更新

本博客基于 AstroPaper 主题，如需同步上游更新：

```bash
# 添加上游远程
$ git remote add upstream https://github.com/satnaing/astro-paper.git

# 获取并合并更新
$ git fetch upstream
$ git merge upstream/main
```

---

## 📬 联系方式

```bash
$ grep "contact" ~/.profile
```

- **GitHub**: [@kwokbyte](https://github.com/kwokbyte)
- **Email**: cherrypicker404@gmail.com

---

```bash
$ echo "Happy blogging! 🚀"
Happy blogging! 🚀
```
