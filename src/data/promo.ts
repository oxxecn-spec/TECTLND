/**
 * 主站数字产品精准匹配 —— 决定「在哪个页面推哪一款 SKU、讲什么话」
 *
 * 覆盖主站 4,619 个营销页面：
 *   149 个国家一级落地页  → 按市场类型分主推
 *   4,470 个国家二级子页  → 按页面意图（choosing/comparison/...）分主推
 *
 * 纯展示层逻辑，不参与 Sveltia CMS 管理，与 src/content 完全隔离。
 * 数据来源：src/data/country-articles.json 的 slug 尾段（意图）与 country code（市场）。
 */

/** 主推 SKU 的 slug */
export type PrimarySlug =
  | 'shop-operation-kit'
  | 'factory-qc-kit'
  | 'large-scale-factory-suite'
  | 'master-bundle'
  | 'homeowner-diy-kit'
  | 'complete-archive';

/** 场景化文案：标题 + 强调词 + 描述 + 角标 */
export interface PromoCopy {
  primary: PrimarySlug;
  heading: string;
  emphasis: string;
  desc: string;
  badge: string;
}

/**
 * 二级子页的 6 种意图（来自 country-articles.json 的 slug 尾段，每种恰好 745 页）
 *   guide        入门指南      → 业主/新手，需要起步资料
 *   choosing     选型对比      → 决策中，需要对比与报价
 *   installation 安装执行      → 已经买了，在干活，需要作业表单
 *   comparison   横向比较      → 已在多款之间比较，需要全貌
 *   maintenance  维护保养      → 售后阶段，需要工单与记录
 *   faq          常见问题      → 零散咨询，需要速查手册
 */
const INTENT_COPY: Record<string, PromoCopy> = {
  choosing: {
    primary: 'master-bundle',
    heading: 'Still deciding which system',
    emphasis: 'fits your opening?',
    desc: 'Comparison sheets, spec checklists and quote templates from a factory that builds all four systems — so you can compare on the same numbers, not marketing copy.',
    badge: 'Best for comparing',
  },
  comparison: {
    primary: 'complete-archive',
    heading: 'Compare every option',
    emphasis: 'side by side',
    desc: 'The full 60-document library in one download — installation specs, maintenance logs, export paperwork and the homeowner planner, side by side for comparison.',
    badge: 'Full comparison set',
  },
  installation: {
    primary: 'shop-operation-kit',
    heading: 'On site and',
    emphasis: 'on the clock?',
    desc: 'The forms a working installer actually fills in — site measurement, order sheets, install checklists and handover records. Ready to print and fill.',
    badge: 'For installers',
  },
  maintenance: {
    primary: 'factory-qc-kit',
    heading: 'Keep every job',
    emphasis: 'on record',
    desc: 'QC checklists, production records and after-sales paperwork that keep a screen business auditable — from the factory floor to the customer file.',
    badge: 'For QC & service',
  },
  guide: {
    primary: 'homeowner-diy-kit',
    heading: 'Starting from',
    emphasis: 'the first measurement',
    desc: 'Twelve worksheets that walk a first-time screen project from inventory and measuring to budget, contract review and install acceptance.',
    badge: 'Start here',
  },
  faq: {
    primary: 'homeowner-diy-kit',
    heading: 'Quick answers,',
    emphasis: 'ready-to-fill forms',
    desc: 'The twelve worksheets most screen questions lead to — measurement, material choice, quote comparison and warranty records — in one $27 download.',
    badge: 'From $27',
  },
};

/** 二级子页默认文案（意图无法识别时兜底） */
const DEFAULT_INTENT_COPY: PromoCopy = {
  primary: 'master-bundle',
  heading: 'Run the business',
  emphasis: 'behind the screen',
  desc: 'The field-tested forms our Foshan factory uses every day — order sheets, QC checklists, export paperwork, plus a DIY kit for homeowners.',
  badge: 'Most complete',
};

/**
 * 业主型市场：这些国家的访客以终端业主为主，主推 $27 的业主 DIY 包；
 * 其余以经销商 / 工程商 / 采购为主，主推门店或工厂包。
 */
const HOMEOWNER_MARKETS = new Set([
  'us', 'uk', 'au', 'nz', 'ca', 'ie', 'za', 'il', 'ae', 'sg', 'my', 'ph',
]);

/** 国家一级落地页的市场分型文案 */
const COUNTRY_COPY: Record<'homeowner' | 'trade', PromoCopy> = {
  homeowner: {
    primary: 'homeowner-diy-kit',
    heading: 'Planning a screen job',
    emphasis: 'for your own home?',
    desc: 'Start with the twelve worksheets that make a home screen project predictable — measure, compare quotes, check the contract, accept the install.',
    badge: 'For homeowners',
  },
  trade: {
    primary: 'shop-operation-kit',
    heading: 'Run the business',
    emphasis: 'behind the screen',
    desc: 'Inquiry to after-sales, the forms a screen shop fills in every day — built in a Foshan factory, used in shops every day. Instant download.',
    badge: 'For dealers & shops',
  },
};

/** 二级子页：按 slug 尾段意图匹配 */
export function matchByIntent(slug: string): PromoCopy {
  const segs = (slug || '').split('-');
  const intent = segs[segs.length - 1] || '';
  return INTENT_COPY[intent] || DEFAULT_INTENT_COPY;
}

/** 国家一级页：按市场类型匹配 */
export function matchByMarket(code: string): PromoCopy {
  const c = (code || '').toLowerCase();
  return HOMEOWNER_MARKETS.has(c) ? COUNTRY_COPY.homeowner : COUNTRY_COPY.trade;
}

/** 指南文章（/guides/*）：按标题与描述判断偏业主还是偏行业 */
export function matchByGuide(title = '', description = '', keywords: string[] = []): PromoCopy {
  const hay = `${title} ${description} ${keywords.join(' ')}`.toLowerCase();
  const trade = /(export|freight|container|wholesale|distributor|factory|contractor|dealer|b2b|oem|procurement)/.test(hay);
  if (trade) {
    return {
      primary: 'shop-operation-kit',
      heading: 'Dealing in screens',
      emphasis: 'as a business?',
      desc: 'Inquiry sheets, order forms, QC checklists and export paperwork — the 13 forms behind a day of trade work, ready to fill.',
      badge: 'For the trade',
    };
  }
  return COUNTRY_COPY.homeowner;
}
