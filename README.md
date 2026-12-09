# CDKAPI 开发者文档

基于 VitePress 的 CDKAPI 用户技术文档站，支持简体中文与英文。

## 目录结构

| 路径 | 说明 |
|------|------|
| `content/zh/`、`content/en/` | 文档源文件，按分类分子目录 |
| `content/categories.json` | 分类定义（名称、语言、排序） |
| `sample/` | 首页模板 |
| `scripts/generate.mjs` | 由 `content/` 生成 VitePress 源树到 `.src/` |
| `.vitepress/` | VitePress 配置与主题 |

`.src/`、`dist/` 均为生成产物，不入库。

## 本地开发

```bash
bun install
bun run dev        # 生成 .src 后启动开发服务器
bun run build      # 生成 .src 后构建到 dist/
bun run preview    # 预览构建结果
```

## 撰写文档

在 `content/<locale>/<category>/` 下新增 Markdown 文件，文件头需包含：

```markdown
---
title: "页面标题"
summary: "页面摘要"
sort: 10
---
```

新增分类时同时更新 `content/categories.json`。文件名与分类 slug 只允许小写字母、数字和连字符。

## 部署

推送到 `main` 后，GitHub Actions（`.github/workflows/docs.yml`）自动构建并发布到 GitHub Pages。首次部署需在仓库 Settings → Pages 中将 Source 设为 GitHub Actions。
