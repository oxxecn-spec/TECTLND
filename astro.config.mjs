import { defineConfig } from 'astro/config';

/**
 * MBORMC 全球品牌官方主页 — www.mbormc.com
 * GitHub 仓库: oxxecn-spec/TECTLND
 *
 * - site 用 www 规范域名，canonical 统一输出 www 版本
 * - trailingSlash:'never' + format:'file' → 产物 about.html，
 *   Cloudflare Pages 会把 /about.html 308 到 /about，故全站内链用无后缀
 */
export default defineConfig({
  site: 'https://www.mbormc.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  compressHTML: true,
});
