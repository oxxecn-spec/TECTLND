import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import countries from '../data/countries.json';
import countryArticles from '../data/country-articles.json';
import longtail from '../data/longtail.json';
import { TOOLKITS } from '../data/toolkits';

const BASE = 'https://www.mbormc.com';

/**
 * 全站 sitemap — 静态页 + 产品 + 文章 + 149国，无后缀规范 URL
 * Cloudflare Pages 会把 /xxx.html 308 到 /xxx，故 sitemap 一律写无后缀。
 */
export const GET: APIRoute = async () => {
  const [posts, products] = await Promise.all([
    getCollection('posts'),
    getCollection('products'),
  ]);
  posts.sort((a, b) => new Date(b.data.pubDate).getTime() - new Date(a.data.pubDate).getTime());
  products.sort((a, b) => a.data.order - b.data.order);

  const statics: Array<[string, string, string]> = [
    ['/', '1.0', 'weekly'],
    ['/products', '0.9', 'weekly'],
    ['/countries', '0.9', 'weekly'],
    ['/solutions', '0.8', 'monthly'],
    ['/how-it-works', '0.8', 'monthly'],
    ['/articles', '0.7', 'weekly'],
    ['/guides', '0.7', 'weekly'],
    ['/toolkits', '0.9', 'weekly'],
    ['/toolkits/how-to-use-43-forms', '0.8', 'monthly'],
    ['/about', '0.7', 'monthly'],
    ['/faq', '0.7', 'monthly'],
    ['/contact', '0.7', 'monthly'],
    ['/shipping', '0.6', 'yearly'],
    ['/privacy', '0.3', 'yearly'],
    ['/terms', '0.3', 'yearly'],
  ];

  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const entries: string[] = [];

  for (const [path, pr, cf] of statics) {
    entries.push(`  <url>\n    <loc>${BASE}${path}</loc>\n    <changefreq>${cf}</changefreq>\n    <priority>${pr}</priority>\n  </url>`);
  }
  // 数字工具包：列表页 + 6 个详情页（从 TOOLKITS 导出，slug 单一来源）
  for (const k of TOOLKITS) {
    entries.push(`  <url>\n    <loc>${BASE}/toolkits/${k.slug}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.9</priority>\n  </url>`);
  }
  for (const p of products) {
    entries.push(`  <url>\n    <loc>${BASE}/products/${p.data.code.toLowerCase()}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>`);
  }
  for (const p of posts) {
    entries.push(`  <url>\n    <loc>${BASE}/articles/${p.id}</loc>\n    <lastmod>${new Date(p.data.pubDate).toISOString().slice(0, 10)}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>`);
  }
  for (const c of countries as any[]) {
    entries.push(`  <url>\n    <loc>${BASE}/${c.code}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>`);
  }
  // 500 长尾指南页
  for (const g of longtail as any[]) {
    entries.push(`  <url>\n    <loc>${BASE}/guides/${g.slug}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.5</priority>\n  </url>`);
  }
  // 指南分页页（第 2 页起，/guides 第 1 页已在 statics）
  const guidePages = Math.ceil((longtail as any[]).length / 30);
  for (let p = 2; p <= guidePages; p++) {
    entries.push(`  <url>\n    <loc>${BASE}/guides/page/${p}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.4</priority>\n  </url>`);
  }
  // 每国 30 篇本地文章（共 4470）
  for (const c of countries as any[]) {
    const arts = (countryArticles as any)[c.code] || [];
    for (const a of arts) {
      entries.push(`  <url>\n    <loc>${BASE}/${c.code}/${a.slug}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.4</priority>\n  </url>`);
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
