# itblog

极简双语（中/英）个人博客，基于 [Astro](https://astro.build) 静态生成。

**线上地址**：<https://zwcblog.github.io/itblog/>

## 部署

推送到 `main` 分支后，GitHub Actions（`.github/workflows/deploy.yml`）会自动构建并发布到 GitHub Pages，无需手动操作。

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | 启动本地开发服务器（localhost:4321） |
| `pnpm build` | 构建静态站点到 `./dist/` |
| `pnpm preview` | 本地预览构建产物 |

## 写文章

在 `src/content/posts/` 下按语言目录新建 Markdown 文件：

- 中文文章：`src/content/posts/zh/my-post.md`
- 英文文章：`src/content/posts/en/my-post.md`

同一篇文章的两个语言版本使用相同的文件名，语言切换时会自动对应跳转。

```markdown
---
title: 文章标题
description: 一句话摘要（可选）
pubDate: 2025-01-01
---

正文……
```

## 自定义

- 站点名称、导航、界面文案：`src/i18n/ui.ts`
- 站点地址（部署后必改）：`astro.config.mjs` 里的 `site`
- 样式：`src/styles/global.css`
