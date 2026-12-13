# MBORMC — Global Official Site

全球品牌官方主页。域名 `www.mbormc.com`，仓库 `oxxecn-spec/TECTLND`。

## 技术栈
- Astro 5（静态输出），Sveltia CMS 后台
- 深海军蓝 + 香槟金国际品牌设计系统
- 头部分离 / 底部分离（`src/components/Header.astro` / `Footer.astro`，全站由 `BaseLayout` 组装）

## 本地开发
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 产物在 dist/
```

> 本沙箱环境 npm 远程 tarball 受限，开发时 `node_modules` 软链接到 jpn.cc 的同栈依赖。正常部署环境用 `npm install` 即可。

## Cloudflare Pages 部署配置
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Root directory**: `/`
- Node.js 版本：20+

## 后台（Sveltia CMS）
- 路径：`/admin/`
- 认证：复用 jpn.cc 的 Cloudflare OAuth Worker（`auth.jpn.cc`），一套授权多站共用。`public/admin/config.yml` 的 `backend.base_url` 已指向 `https://auth.jpn.cc`
- 图片上传目录：`public/images/uploads`

## 内容结构
- 四款产品：`src/content/products/*.md`（FD01/FD04/H01/H05）
- 文章：`src/content/posts/*.md`
- 149 国本地化数据：`src/data/countries.json`（复用自 jpn.cc 的多语言资产）
- 站点设置：`src/content/settings/general.md`

## SEO
- `sitemap.xml` / `robots.txt` 由 Astro 动态端点生成（`/src/pages/sitemap.xml.ts`）
- 全站无后缀规范 URL（CF Pages Pretty URLs 处理 .html → 无后缀）
- 国家页含 hreflang 互指 + FAQPage 结构化数据
- 定制产品按尺寸报价，不显示价格、不虚构评价
