# 作品集和技术笔记

| 地址 | 内容 | 源文件 |
| :-- | :-- | :-- |
| `/` | 作品集 | `portfolio/`，生成好的静态文件 |
| `/notes/`、`/blog/…`、`/projects/…`、`/about/` | 技术笔记 | `src/` |

构建时先生成笔记站，再把 `portfolio/` 盖到根目录，见 `scripts/generate-static-routes.mjs`。

## 更新作品集

`portfolio/` 是在另一个不公开的工作区里生成的，不要在这里手改。在那个工作区里运行一条命令：

```bash
node tools/export.mjs <本仓库目录>
```

它会重新生成网页、检查有没有不该公开的内容，再替换 `portfolio/`。看过改动后，在本仓库提交。本地看整站用 `npm run build && npm run preview`；`npm run dev` 只有笔记，没有作品集。

## 技术笔记

一个静态技术笔记站，用来放 AI / Agent、前端、RAG、安全研究和部署运维相关记录。公开页面只写方法和复盘，不放真实配置、账号凭据、内网信息或投递细节。

## Tech Stack

- React + Vite + TypeScript
- MDX notes in `src/content/posts`
- Vitest content checks and privacy scan
- GitHub Pages workflow in `.github/workflows/deploy.yml`

## Local Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm test
npm run privacy:scan
npm run build
```

Public pages only expose email and GitHub. Do not add phone numbers, credentials, internal deployment details, private IPs, interview notes, or company-specific application material.
