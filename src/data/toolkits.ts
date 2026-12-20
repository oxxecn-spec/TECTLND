/**
 * Toolkits 展示数据 —— 数字产品（可下载表单包）销售页专用
 *
 * 【边界说明】本文件属于「展示层」，不参与 Sveltia CMS 管理，
 * 与 src/content（后台内容）、src/data/countries.json 等后台数据完全隔离。
 * 数字产品销售文案集中在此，改这里即改全站 toolkits 页面，不触碰后台。
 *
 * 【文案来源】基于用户最新提供的 5 套数字产品包文案（2026-12）完整重写：
 *   SKU01 Local Window & Screen Shop Operation Kit ... $97  (13 forms)
 *   SKU02 Small-Medium Factory Production & QC .... $147 (20 forms)
 *   SKU03 Large-Scale Window Factory Full-Process ... $247 (SKU01 + SKU02 + 13 = 43)
 *   SKU04 Global Window & Screen Industry Master .... $297 (SKU03 全部 + 5 本 Reference Guides)
 *   SKU05 Homeowner Window & Screen DIY Planning ... $27  (12 worksheets)
 *   SKU06 Complete Archive (all 5 bundled) .......... $347 (de-duplicated, 55 forms + 5 guides)
 *
 * 【Payhip 链接】buyUrl 走 Payhip 托管结账（MoR 代收 VAT/GST + 自动交付 ZIP）。
 * 采用 Direct Checkout Link：https://payhip.com/buy?link=<产品key>，点击 Buy 直达结账。
 * 只需在下方 PAYHIP_KEYS 填入 6 个产品 key，全站 Buy 按钮自动生效；
 * 支持填纯 key / 产品页链接 / 结账链接三种格式。未填时兜底跳商店首页，不出坏链。
 */

export interface FormDetail {
  code: string;
  name: string;
  desc: string;
}

export interface Toolkit {
  slug: string;
  code: string;
  name: string;
  shortName: string;
  coverLabel: string;
  price: number;
  priceLabel: string;
  tagline: string;
  badge: string;
  audience: string;
  formCount: string;
  hero: string;
  accent: string;
  intro: string;
  problem: string[];
  features: string[];
  included: string[];
  notIncluded?: string[];
  formDetails: FormDetail[];
  outcome: string[];
  officialCopy?: string;
  excludedDocs?: string[];
  guides?: Array<{
    code: string;
    name: string;
    desc: string;
    chapters?: Array<{ title: string; points: string[] }>;
  }>;
  contrast?: {
    villa: string[];
    apartment: string[];
  };
  whoFor: string[];
  useCases: string[];
  faqs: Array<{ q: string; a: string }>;
  buyUrl: string;
  upsell?: string;
  /** 相邻 SKU 交叉推荐（升级阶梯 / 补全全家桶），顶级 SKU 留空 */
  related?: Array<{ slug: string; relation: string; note: string }>;
}

/**
 * Payhip 结账配置（唯一需要改的地方）
 * ------------------------------------------------------------------
 * 每个 SKU 在 Payhip 建好产品后，拿到它的产品 key（例：https://payhip.com/b/ean3D
 * 里的 "ean3D"，或编辑产品页地址栏里的 key），填到下面对应位置即可。
 * 三种写法都支持：
 *   'ean3D'                          → 纯 key（推荐）
 *   'https://payhip.com/b/ean3D'     → 产品页链接，自动转成直达结账
 *   'https://payhip.com/buy?link=ean3D' → 已是结账链接，原样使用
 * 留空 '' 时 Buy 按钮跳 Payhip 商店首页，不会出现 404 坏链。
 */
const PAYHIP_KEYS: Record<string, string> = {
  '01': 'ASu9w', // SKU 01 Local Window & Screen Shop Operation Kit · $97
  '02': 'K1qh2', // SKU 02 Small-Medium Factory Production & QC Toolkit · $147
  '03': 'rYKV0', // SKU 03 Large-Scale Window Factory Full-Process Management Suite · $247
  '04': 'lyNP6', // SKU 04 Global Window & Screen Industry Master Bundle · $297
  '05': 'PiEtl', // SKU 05 Homeowner Window & Screen DIY Planning Kit · $27
  '06': 'mw13Z', // SKU 06 Complete Archive — All 5 Toolkits · $347
};
const PAYHIP_STORE = 'https://payhip.com'; // 留空 key 时的兜底商店首页


function payhipCheckout(sku: string): string {
  const raw = (PAYHIP_KEYS[sku] || '').trim();
  if (!raw) return PAYHIP_STORE;
  // 已是完整结账链接
  if (/^https?:\/\//i.test(raw)) {
    if (/[?&]link=/i.test(raw)) return raw;
    // 产品页链接 https://payhip.com/b/ean3D → 取末尾 key
    const key = raw.match(/\/b\/([^/?#]+)/i)?.[1];
    return key ? `${PAYHIP_STORE}/buy?link=${key}` : raw;
  }
  // 纯 key —— 不附加任何追踪参数，Payhip 后台直接按链接计数即可
  return `${PAYHIP_STORE}/buy?link=${raw}`;
}

export const TOOLKITS: Toolkit[] = [
  {
    slug: 'shop-operation-kit',
    code: 'SKU 01',
    name: 'Local Window & Screen Shop Operation Kit',
    shortName: '门店经营工具包',
    coverLabel: 'Shop Kit',
    price: 97,
    priceLabel: '$97',
    tagline: 'All-in-one document templates for local window & screen shops, renovation contractors and dealers — front desk to after-sales, plus four homeowner self-use forms.',
    badge: 'Start here',
    audience: 'Window & screen shops, renovation contractors, building-material dealers, resellers',
    formCount: '13 forms',
    hero: '/images/toolkits/shop-operation-kit-2026.webp',
    accent: '#3b82f6',
    intro: 'Built for local window & screen shops, renovation contractors and building-material dealers — not factories. It covers the full front-desk workflow a sales-and-install business actually runs: inquiry, site survey, measurement, quotation, order confirmation, installation scheduling, delivery acceptance, warranty registration and after-sales. Plus four simplified self-use forms for homeowners. Works for custom windows, screens, folding doors and fence businesses worldwide.',
    problem: [
      'Inquiries, quotes and installation dates live in chat threads and sticky notes — until a job quietly slips through the cracks.',
      'Deposit and balance payments are remembered, not recorded — and that is where client disputes start.',
      'After a job is done, there is no clean record of the acceptance or the follow-up, so repeat business is left to chance.',
    ],
    features: [
      'Designed for shops, dealers and installers — not factories',
      'Nine business forms plus four homeowner self-use forms',
      'Supports custom window, screen, folding door and fence businesses',
      'Editable fillable PDF, ready to use with overseas customers',
      'No factory production or export documents',
    ],
    included: [
      'Customer Inquiry Log',
      'Site Survey Inspection Form',
      'On-site Measurement Record',
      'Quotation Form',
      'Customer Order Confirmation',
      'Installation Appointment Log',
      'Site Delivery Acceptance Form',
      'Warranty Registration Form',
      'After-sales Service Support Ticket',
      'Homeowner Self Audit Form',
      'Homeowner DIY Measurement Record',
      'Homeowner Risk & Priority Assessment Sheet',
      'Homeowner Project Action Plan',
    ],
    formDetails: [
      { code: '01', name: 'Customer Inquiry Log', desc: 'Capture every lead in one place — contact details, window/screen type, rough size and follow-up status, so no inquiry is ever lost.' },
      { code: '02', name: 'Site Survey Inspection Form', desc: 'Record site conditions and existing openings before any quote is issued.' },
      { code: '03', name: 'On-site Measurement Record', desc: 'Structured width, height and diagonal readings with mm/inch fields and space for photos.' },
      { code: '04', name: 'Quotation Form', desc: 'Present a clean, itemised quote — profile, glass, mesh, hardware and labour — that is easy for a customer to approve.' },
      { code: '05', name: 'Customer Order Confirmation', desc: 'Lock in specs, price and terms in writing before ordering or production.' },
      { code: '06', name: 'Installation Appointment Log', desc: 'Plan crews, confirm site access and track reschedules.' },
      { code: '07', name: 'Site Delivery Acceptance Form', desc: 'Let the customer sign off on delivery and installation — a clear handover point that prevents disputes.' },
      { code: '08', name: 'Warranty Registration Form', desc: 'Register warranty terms and dates in a traceable record.' },
      { code: '09', name: 'After-sales Service Support Ticket', desc: 'Log, assign and close post-installation issues instead of scattered messages.' },
      { code: '10', name: 'Homeowner Self Audit Form', desc: 'A simple self-check so the homeowner can assess their own windows and screens.' },
      { code: '11', name: 'Homeowner DIY Measurement Record', desc: 'Plain-language measuring guide with mm/inch fields and photo tips to avoid size errors.' },
      { code: '12', name: 'Homeowner Risk & Priority Assessment Sheet', desc: 'Help homeowners rank what needs attention first.' },
      { code: '13', name: 'Homeowner Project Action Plan', desc: 'Turn findings into a clear, step-by-step plan.' },
    ],
    outcome: [
      'Run inquiries, quotes, installs and after-sales from one consistent set of records.',
      'Settle payment and acceptance questions with signed documents, not memories.',
      'Give your sales and install team a lightweight system they will actually use.',
    ],
    whoFor: [
      'Local window & screen shops, renovation contractors and dealers',
      'Building-material and hardware dealers',
      'Independent sales agents who do not run a factory',
    ],
    useCases: [
      'Standardize how your team logs inquiries and quotes jobs',
      'Schedule installations and confirm acceptance on site',
      'Keep deposits, balances, warranty and after-sales records in one place',
    ],
    faqs: [
      { q: 'Who is this for?', a: 'Local window & screen shops, renovation contractors, building-material dealers and installation teams. It contains no factory production or export documents — those are in SKU 02, 03 and 04.' },
      { q: 'What do I receive after purchase?', a: 'A ZIP with 13 forms plus the license page, each form as a Fillable PDF and a Print-Ready PDF, in both A4 and US Letter.' },
      { q: 'Why are there four homeowner forms in a business kit?', a: 'They are simplified versions a supplier hands to its customer with a quotation. They are not the full homeowner planning pack — the complete twelve-worksheet version for house owners is sold separately as SKU 05.' },
    ],
    buyUrl: payhipCheckout('01'),
    upsell: 'A standalone kit for dealers and installers. Need factory QC or export documents? See SKU 02–04.',
    related: [
      { slug: 'complete-archive', relation: 'All five toolkits', note: 'Run the shop and own the factory, export, sales and homeowner kits too — all five in one download.' },
      { slug: 'factory-qc-kit', relation: 'Add factory QC', note: 'Also run a workshop? SKU 02 adds the production and quality closed loop this kit leaves out.' },
    ],
  },
  {
    slug: 'factory-qc-kit',
    code: 'SKU 02',
    name: 'Small-Medium Factory Production & QC Toolkit',
    shortName: '中小工厂生产品控包',
    coverLabel: 'Factory QC',
    price: 147,
    priceLabel: '$147',
    tagline: 'A production and quality control form set for small and mid-sized manufacturing workshops — order review through IQC, FAI, IPQC, FQC/OQC, non-conformance, 8D, CAPA, ECN and traceability.',
    badge: 'ISO quality',
    audience: 'Small and mid-sized manufacturing factories — building materials, hardware, electronics, plastics, machining, OEM workshops',
    formCount: '20 forms',
    hero: '/images/toolkits/factory-qc-kit-2026.webp',
    accent: '#22c55e',
    intro: 'A factory-side production and quality control system for small and mid-sized manufacturing workshops. It covers the whole loop: an order is reviewed before it enters the line, incoming material is checked at goods-in, the first piece is verified against the drawing, the line is patrolled while it runs, finished goods are inspected before and after they leave, and every non-conformance is recorded, contained, corrected and closed. Written for small and mid-sized factories — building materials and hardware, electronics, plastics, machining and OEM workshops — that need a working quality system without a full-time QA department.',
    problem: [
      'Material arrives, gets mixed into a batch, and nobody can trace which supplier it came from.',
      'A customer audit or factory inspection comes up — and there is no consistent ISO document trail to show.',
      'Nonconformities, rework and calibration are handled by memory, so the same problems keep returning.',
    ],
    features: [
      'A complete production and QC closed loop — 20 forms',
      'Order review, work order, IQC, FAI, IPQC, FQC/OQC, NCR, 8D, CAPA, ECN',
      'Material issuance, return and supplementary slips',
      'Batch traceability, SQA supplier audit and supplier performance scorecard',
      'Equipment calibration and RMA customer returns',
    ],
    included: [
      'Order Review Form',
      'Production Work Order',
      'Incoming Material IQC Inspection Record',
      'FAI First Article Inspection Report',
      'IPQC In-Process Patrol Inspection',
      'FQC Final Inspection Report',
      'OQC Outgoing Inspection Record',
      'Non-conforming Product Report (NCR)',
      'Nonconforming Material Hold & Disposition Record',
      'ECN Engineering Change Notice',
      '8D Problem Solving Report',
      'CAPA Corrective Action Request',
      'Material Issuance Slip',
      'Material Return Slip',
      'Supplementary Material Application',
      'Batch Traceability Card',
      'SQA Supplier Audit Checklist',
      'Supplier Performance Scorecard',
      'Equipment Calibration Record',
      'RMA Customer Return Record',
    ],
    notIncluded: [
      'Window-specific technical sheets & export documents — in SKU 03',
      'The five strategy handbooks — in SKU 04',
      'Dealer & installer front-office forms — in SKU 01',
    ],
    formDetails: [
      { code: '01', name: 'Order Review Form', desc: 'Check feasibility, specification, quantity and delivery date before the order is released to production, so problems are found on paper instead of on the line.' },
      { code: '02', name: 'Production Work Order', desc: 'Turn a released order into a workshop instruction: spec, quantity, line, due date and stage sign-offs.' },
      { code: '03', name: 'Incoming Material IQC Inspection Record', desc: 'Inspect incoming material by supplier, batch and quantity, with a clear pass, hold or reject decision before it reaches the store.' },
      { code: '04', name: 'FAI First Article Inspection Report', desc: 'Verify the first piece against the drawing and record the approved sample as the benchmark for the whole run.' },
      { code: '05', name: 'IPQC In-Process Patrol Inspection', desc: 'Scheduled patrol checks during production that catch drift early, before a whole batch is affected.' },
      { code: '06', name: 'FQC Final Inspection Report', desc: 'The last quality gate inside the factory: dimensions, appearance and function checked and signed before packing.' },
      { code: '07', name: 'OQC Outgoing Inspection Record', desc: 'Verify the packed shipment before it leaves, so only conforming goods are handed over to the customer or the carrier.' },
      { code: '08', name: 'Non-conforming Product Report (NCR)', desc: 'Raise a non-conformance, record its cause and its disposition, and keep the issue inside the correction loop.' },
      { code: '09', name: 'Nonconforming Material Hold & Disposition Record', desc: 'Tag, segregate and dispose of suspect material so rejected goods can never be mixed back into production.' },
      { code: '10', name: '8D Problem Solving Report', desc: 'Structured 8-discipline root-cause analysis and permanent corrective action, not a guess at what went wrong.' },
      { code: '11', name: 'CAPA Corrective & Preventive Action Request', desc: 'Raise, track and verify corrective and preventive actions through to closure.' },
      { code: '12', name: 'ECN Engineering Change Notice', desc: 'Control engineering and specification changes with a before-and-after record and an approval trail.' },
      { code: '13', name: 'Material Issuance Slip', desc: 'Record material issued to the line, with quantity and operator, so usage stays traceable.' },
      { code: '14', name: 'Material Return Slip', desc: 'Log unused or rejected material returned to stock, keeping inventory and batch numbers accurate.' },
      { code: '15', name: 'Supplementary Material Application', desc: 'Request and authorise extra material for a job, with the reason and the approval recorded.' },
      { code: '16', name: 'Batch Traceability Card', desc: 'Tie material lots, work orders and finished output to one batch, so any unit can be traced back.' },
      { code: '17', name: 'SQA Supplier Audit Checklist', desc: 'Audit suppliers on quality system, process control and delivery, with a scoreable checklist.' },
      { code: '18', name: 'Supplier Performance Scorecard', desc: 'Score suppliers on quality, delivery, price and service to build an objective supplier decision.' },
      { code: '19', name: 'Equipment Calibration Record', desc: 'Track calibration dates, results and next-due dates for gauges, jigs and measuring equipment so readings stay audit-ready.' },
      { code: '20', name: 'RMA Customer Return Record', desc: 'Log a customer return, its reason, the judgement and the resolution, with a complete closing record.' },
    ],
    outcome: [
      'Meet customer audits and factory inspections with a consistent ISO document trail.',
      'Trace quality from incoming material to outgoing goods across any manufacturing line.',
      'Close nonconformities and corrective actions through a repeatable, documented loop.',
    ],
    whoFor: [
      'General manufacturing and hardware factories',
      'Aluminium workshops and building-material factories',
      'Small OEM factories needing basic ISO audit documents',
    ],
    useCases: [
      'Build an ISO quality closed-loop workflow on paper',
      'Prepare for customer audits and factory inspections',
      'Track nonconformity, rework, calibration and supplier performance',
    ],
    faqs: [
      { q: 'Is this only for window factories?', a: 'No. It is a general-purpose ISO QC toolkit for metal, hardware, aluminium, building-material and other OEM factories.' },
      { q: 'Does it include window or export documents?', a: 'No. Window-specific technical sheets and export documents are in SKU 03. Sales templates are in SKU 04.' },
      { q: 'What do I receive after purchase?', a: 'A ZIP with 20 production and QC forms plus the license page, each form as a Fillable PDF and a Print-Ready PDF, in both A4 and US Letter.' },
    ],
    buyUrl: payhipCheckout('02'),
    upsell: 'SKU 03 adds the shop front desk, seven window-specific production records and three export operations forms on top of this factory QC core — 43 forms in all.',
    related: [
      { slug: 'large-scale-factory-suite', relation: 'Next step up', note: 'SKU 03 keeps all 20 forms here and adds the shop front desk, window-specific production records and the full export chain.' },
      { slug: 'complete-archive', relation: 'All five toolkits', note: 'Add the shop, sales and homeowner kits as well — the complete archive, de-duplicated.' },
    ],
  },
  {
    slug: 'large-scale-factory-suite',
    code: 'SKU 03',
    name: 'Large-Scale Window Factory Full-Process Management Suite',
    shortName: '规模化门窗工厂全流程包',
    coverLabel: 'Full-Process Suite',
    price: 247,
    priceLabel: '$247',
    tagline: 'Full-process management suite for large-scale window, screen and custom manufacturing factories — all of SKU 02, plus window-specific production records and the complete export document set.',
    badge: 'For export',
    audience: 'Self-operated window & screen export factories, folding-door & fence manufacturers',
    formCount: '43 forms',
    hero: '/images/toolkits/large-scale-factory-suite-2026.webp',
    accent: '#eab308',
    intro: 'A full-process management suite for large-scale window, screen, door and fence factories that both manufacture domestically and export overseas. It includes all 20 forms from SKU 02 Small-Medium Factory Production & QC Toolkit, plus seven window-specific production records, three export desk records and the complete ISO quality core — 43 forms in total, covering everything from inquiry and dimension confirmation through production control, inspection, container loading and shipment tracking.',
    problem: [
      'A big export order is split into batches — and no single log ties samples, work orders, packing and containers together.',
      'Bulk goods drift away from the approved sample, with no signed record of the agreed configuration.',
      'Container loading, invoices and origin certificates are assembled from memory — risking missing documents and shipment delays.',
    ],
    features: [
      'Fully includes all 20 forms from SKU 02 Small-Medium Factory Production & QC Toolkit',
      'Window, screen, door & fence specific production records (7 forms)',
      'Export desk records — container loading, claims, multi-project tracking (3 forms)',
      'ISO-style trail — order review, IQC, FAI, IPQC, FQC/OQC, NCR, 8D, CAPA, ECN',
      'One set from inquiry, production and inspection through to shipment',
    ],
    included: [
      'Front desk, 13 forms — inquiry, survey, measurement, quote, order, install, acceptance, warranty, after-sales, plus 4 homeowner sheets (all of SKU 01)',
      'Factory, 20 forms — order review, work order, IQC, FAI, IPQC, FQC/OQC, NCR, hold & disposition, 8D, CAPA, ECN, material slips, traceability, supplier audit, scorecard, calibration, RMA (all of SKU 02)',
      'Window-specific, 7 forms — cutting, assembly, pet screen mesh, hardware, final QC, batch tracking, sample confirmation',
      'Export desk, 3 forms — container loading, claim & rework, multi-project summary',
    ],
    notIncluded: [
      'Strategy handbooks and the digital acquisition playbook — in SKU 04 Global Window & Screen Industry Master Bundle',
    ],
    formDetails: [
      { code: '01', name: 'Customer Inquiry Log', desc: 'Capture every lead in one place — contact details, window/screen type, rough size and follow-up status, so no inquiry is ever lost.' },
      { code: '02', name: 'Site Survey Inspection Form', desc: 'Record site conditions and existing openings before any quote is issued.' },
      { code: '03', name: 'On-site Measurement Record', desc: 'Structured width, height and diagonal readings with mm/inch fields and space for photos.' },
      { code: '04', name: 'Quotation Form', desc: 'Present a clean, itemised quote — profile, glass, mesh, hardware and labour — that is easy for a customer to approve.' },
      { code: '05', name: 'Customer Order Confirmation', desc: 'Lock in specs, price and terms in writing before ordering or production.' },
      { code: '06', name: 'Installation Appointment Log', desc: 'Plan crews, confirm site access and track reschedules.' },
      { code: '07', name: 'Site Delivery Acceptance Form', desc: 'Let the customer sign off on delivery and installation — a clear handover point that prevents disputes.' },
      { code: '08', name: 'Warranty Registration Form', desc: 'Register warranty terms and dates in a traceable record.' },
      { code: '09', name: 'After-sales Service Support Ticket', desc: 'Log, assign and close post-installation issues instead of scattered messages.' },
      { code: '10', name: 'Homeowner Self Audit Form', desc: 'A simple self-check so the homeowner can assess their own windows and screens.' },
      { code: '11', name: 'Homeowner DIY Measurement Record', desc: 'Plain-language measuring guide with mm/inch fields and photo tips to avoid size errors.' },
      { code: '12', name: 'Homeowner Risk & Priority Assessment Sheet', desc: 'Help homeowners rank what needs attention first.' },
      { code: '13', name: 'Homeowner Project Action Plan', desc: 'Turn findings into a clear, step-by-step plan.' },
      { code: '14', name: 'Incoming Material IQC Inspection Sheet', desc: 'Inspect incoming material by supplier, batch and quantity before it reaches the store.' },
      { code: '15', name: 'Production Work Order', desc: 'Turn a released order into a workshop instruction: spec, quantity, line, due date and stage sign-offs.' },
      { code: '16', name: 'Cutting Process Record', desc: 'Record cut lengths, allowances and machine settings so every profile is cut to the same standard.' },
      { code: '17', name: 'Window Assembly Process Checklist', desc: 'Step through frame assembly, corner joints, glazing and sealing with a signed check at each stage.' },
      { code: '18', name: 'Pet Screen Mesh Assembly Inspection Log', desc: 'Check mesh tension, spline seating and frame fit — the difference between a screen that lasts and one that sags.' },
      { code: '19', name: 'Hardware Parts Check List', desc: 'Verify handles, hinges, rollers, locks and accessories against the order before the unit leaves the line.' },
      { code: '20', name: 'Finished Goods Final QC Inspection Form', desc: 'The last gate inside the factory — dimensions, appearance and function checked and signed before packing.' },
      { code: '21', name: 'Batch Production Tracking Log', desc: 'Track a production batch from release through completion, so an order can always be traced to the day it was made.' },
      { code: '22', name: 'Sample Confirmation Form', desc: 'Log the sample configuration and capture the client sign-off — the reference bulk goods are measured against.' },
      { code: '23', name: 'RMA Customer Return Record', desc: 'Log a customer return, its reason, the judgement and the resolution, with a complete closing record.' },
      { code: '24', name: 'Container Loading Checklist', desc: 'The core export record — count cartons, confirm marks, photograph the loading and record every detail at the container door.' },
      { code: '25', name: 'Claim & Rework Management Form', desc: 'Log an overseas claim, the root cause and the corrective action, with the closing record for the customer.' },
      { code: '26', name: 'Multi-project Order Summary Log', desc: 'Keep several export projects on one page — deadlines, stage, blockers and what each customer is waiting on.' },
      { code: '27', name: 'Order Review Form', desc: 'Check feasibility, specification, quantity and delivery date before the order is released to production.' },
      { code: '28', name: 'FAI First Article Inspection Report', desc: 'Verify the first piece against the drawing and record the approved sample as the benchmark for the whole run.' },
      { code: '29', name: 'IPQC In-Process Patrol Inspection', desc: 'Scheduled patrol checks during production that catch drift early, before a whole batch is affected.' },
      { code: '30', name: 'FQC Final Inspection Report', desc: 'The last quality gate inside the factory — dimensions, appearance and function checked and signed before packing.' },
      { code: '31', name: 'OQC Outgoing Inspection Record', desc: 'Verify the packed shipment before it leaves, so only conforming goods are handed over to the customer or the carrier.' },
      { code: '32', name: 'Non-conforming Product Report (NCR)', desc: 'Raise a non-conformance, record its cause and its disposition, and keep the issue inside the correction loop.' },
      { code: '33', name: 'Non-conformity Isolation & Disposition Record', desc: 'Tag, segregate and dispose of suspect material so rejected goods can never be mixed back into production.' },
      { code: '34', name: '8D Problem Solving Report', desc: 'Structured 8-discipline root-cause analysis and permanent corrective action, not a guess at what went wrong.' },
      { code: '35', name: 'CAPA Corrective & Preventive Action Request', desc: 'Raise, track and verify corrective and preventive actions through to closure.' },
      { code: '36', name: 'ECN Engineering Change Notice', desc: 'Control engineering and specification changes with a before-and-after record and an approval trail.' },
      { code: '37', name: 'Material Issuance Slip', desc: 'Record material issued to the line, with quantity and operator, so usage stays traceable.' },
      { code: '38', name: 'Material Return Slip', desc: 'Log unused or rejected material returned to stock, keeping inventory and batch numbers accurate.' },
      { code: '39', name: 'Supplementary Material Application', desc: 'Request and authorise extra material for a job, with the reason and the approval recorded.' },
      { code: '40', name: 'Batch Traceability Card', desc: 'Tie material lots, work orders and finished output to one batch, so any unit can be traced back.' },
      { code: '41', name: 'SQA Supplier Audit Checklist', desc: 'Audit suppliers on quality system, process control and delivery, with a scoreable checklist.' },
      { code: '42', name: 'Supplier Performance Scorecard', desc: 'Score suppliers on quality, delivery, price and service to build an objective supplier decision.' },
      { code: '43', name: 'Equipment Calibration Record', desc: 'Track calibration dates, results and next-due dates for gauges, jigs and measuring equipment so readings stay audit-ready.' },
    ],
    outcome: [
      'Run an export order from inquiry to container loading on one consistent document set.',
      'Hand the forwarder, the broker and the customer the same signed record of what was loaded, and when.',
      'Keep bulk goods aligned with the approved sample and handle claims with written records.',
    ],
    whoFor: [
      'Self-owned window & screen export factories',
      'Folding-door, entry-door and aluminium fence manufacturers with export business',
      'Factories shipping FOB / CIF / DDP to global markets',
    ],
    useCases: [
      'Manage window-specific production from inquiry to dispatch',
      'Prove what was loaded, when, and against which approved sample',
      'Track container loading and overseas shipments with less risk',
    ],
    faqs: [
      { q: 'Does this include SKU 02?', a: 'Yes. All 20 forms from SKU 02 are inside, plus 13 front-desk and homeowner forms from SKU 01, seven window-specific production records and three export desk records — 13 + 20 + 7 + 3 = 43.' },
      { q: 'Does it include invoices, packing lists or certificates of origin?', a: 'No. The three export desk forms cover container loading, claims and multi-project tracking — the records that decide whether the goods arrive right and whether you get paid. Invoices, packing lists and origin certificates are issued by you or your forwarder, not by this kit.' },
      { q: 'Does it include the strategy handbooks?', a: 'No. The strategy handbooks — climate-zone material selection, material comparison, dealer evaluation, SOP overview and the digital acquisition playbook — are in SKU 04 Global Window & Screen Industry Master Bundle.' },
    ],
    buyUrl: payhipCheckout('03'),
    upsell: 'SKU 04 adds five strategy handbooks — climate-zone material selection, dealer evaluation, SOP overview and a digital acquisition playbook — on top of this suite.',
    related: [
      { slug: 'master-bundle', relation: 'Next step up', note: 'SKU 04 keeps this entire 43-form suite and adds five strategy handbooks — material selection, dealer evaluation, SOP overview and a digital acquisition playbook.' },
      { slug: 'complete-archive', relation: 'All five toolkits', note: 'You already have the factory core. Add the shop and homeowner kits in the complete archive.' },
    ],
  },
  {
    slug: 'master-bundle',
    code: 'SKU 04',
    name: 'Global Window & Screen Industry Master Bundle',
    shortName: '行业大师合集',
    coverLabel: 'Master Bundle',
    price: 297,
    priceLabel: '$297',
    tagline: 'The industry master bundle — all 43 business forms from the shop, factory and export chain, plus five strategy handbooks for climate-zone material selection, dealer evaluation and digital acquisition.',
    badge: 'Strategy layer',
    audience: 'Export sales teams, factory sales departments, overseas marketing operators',
    formCount: '43 forms + 5 guides',
    hero: '/images/toolkits/master-bundle-2026.webp',
    accent: '#ec4899',
    intro: 'The complete window and screen industry bundle. It includes all 43 business forms from the shop, factory and export chain, plus five strategy handbooks that are written to be read and copied from — climate-zone material selection, aluminium and mesh comparison, distributor evaluation, SOP overview and a full digital acquisition playbook for Google, YouTube, Instagram, Facebook, TikTok and LinkedIn.',
    problem: [
      'A business that touches the front desk, the factory floor and the export desk runs on records that live in three different places.',
      'Material and product choices get made by whoever is in the room, not by a written standard that holds across regions.',
      'Marketing effort is scattered across channels with no shared playbook, so the same lessons get relearned every quarter.',
    ],
    features: [
      'Contains all 43 business forms from SKU 03',
      'Five strategy handbooks — reading PDFs with no input fields, ready to copy from',
      'Climate-zone material selection and aluminium/mesh comparison',
      'Distributor partner evaluation and a standard operating procedure overview',
      'A complete digital acquisition playbook covering six platforms and your own website',
    ],
    included: [
      'All 43 business forms from SKU 03 Large-Scale Window Factory Full-Process Management Suite',
      'Global Climate Zone Material Selection Guide',
      'Aluminium & Mesh Material Comparison Handbook',
      'Distributor Partner Evaluation Template',
      'Standard Operation Procedure Overview',
      'Window & Screen Dealer Digital Acquisition Playbook',
    ],
    formDetails: [
      { code: 'G01', name: 'Global Climate Zone Material Selection Guide', desc: 'Map climate to profile, mesh and hardware — North America, Australia, the Middle East and Europe each need a different specification.' },
      { code: 'G02', name: 'Aluminium & Mesh Material Comparison Handbook', desc: 'Side-by-side comparison of aluminium systems, mesh types and hardware — PET vs stainless steel vs aluminium, thermal break vs standard.' },
      { code: 'G03', name: 'Distributor Partner Evaluation Template', desc: 'A structured template for assessing and managing overseas distributors and dealer partners — score the fit, record the agreement, review performance.' },
      { code: 'G04', name: 'Standard Operation Procedure Overview', desc: 'A readable overview of how the whole operation should run, from enquiry handling through production control to export shipment and after-sales.' },
      { code: 'G05', name: 'Window & Screen Dealer Digital Acquisition Playbook', desc: 'The full internet acquisition plan in five chapters — platform selection, a short video content system with a 50+ topic library, website and lead conversion SOP, and a weekly/monthly operating calendar.' },
    ],
    outcome: [
      'One package covers the shop, the factory floor, the export desk and the marketing strategy.',
      'Give the team a written standard for material and product selection instead of ad-hoc judgement.',
      'Hand every salesperson the same acquisition playbook instead of reinventing it on every channel.',
    ],
    whoFor: [
      'Window and screen factories with their own production line',
      'Export trading companies and importers',
      'Overseas distributors and dealer networks',
      'Brand and marketing teams running lead generation',
    ],
    useCases: [
      'Standardise material specification across climate zones and sales territories',
      'Onboard a new team member on the full operating flow with one reading document',
      'Run a repeatable acquisition playbook across six platforms and your own website',
    ],
    faqs: [
      { q: 'How is this different from SKU 03?', a: 'SKU 03 gives you the 43 operating forms. SKU 04 keeps all of them and adds five strategy handbooks — a reading layer that tells you how to choose materials, evaluate distributors, run the operation and win customers online.' },
      { q: 'Are the handbooks fillable?', a: 'No, and that is deliberate. The 43 business forms are fillable PDFs with input fields. The five handbooks are reading documents — open a chapter, copy the template, apply it. The forms ship as Fillable and Print-Ready in A4 and US Letter; the handbooks ship in both paper sizes.' },
      { q: 'Does it cover marketing and lead generation?', a: 'Yes, as strategy rather than as tracking forms. The Digital Acquisition Playbook covers platform selection, a short video content system, hashtag and shooting standards, your website page list, lead conversion SOP, and a weekly/monthly calendar with the KPI that matters — inquiries and quote requests, not views.' },
    ],
    buyUrl: payhipCheckout('04'),
    upsell: 'This is our most complete package — factory, export and strategy handbooks in one.',
    related: [
      { slug: 'complete-archive', relation: 'Complete the set', note: 'SKU 04 covers factory, export and strategy handbooks. The archive adds the shop operations and homeowner kits.' },
      { slug: 'shop-operation-kit', relation: 'For the front desk', note: 'Running dealers or installers too? SKU 01 covers inquiries, quotes and after-sales.' },
    ],
  },
  {
    slug: 'homeowner-diy-kit',
    code: 'SKU 05',
    name: 'Homeowner Window & Screen DIY Planning Kit',
    shortName: '业主决策工具包',
    coverLabel: 'Homeowner Kit',
    price: 27,
    priceLabel: '$27',
    tagline: 'A planning kit for private homeowners — inventory, measurement, material selection, quote comparison, budget, contract review, acceptance and warranty.',
    badge: 'For homeowners',
    audience: 'Owners of detached houses, villas and self-owned homes in the US, Australia and the UK',
    formCount: '12 worksheets',
    hero: '/images/toolkits/homeowner-diy-kit-2026.webp',
    accent: '#8b5cf6',
    intro: 'A complete planning kit for private homeowners — not a contractor\u2019s paperwork. Twelve printable worksheets that take you from "which windows does this house actually have?" to "the installer has finished and I know whether to sign off." Written for individual owners of detached houses and self-owned homes in the US, Australia and the UK who are renovating, replacing windows, adding screens, fitting pet-proof mesh or upgrading a sunroom. It is a decision tool you own and fill in yourself, then hand to whichever supplier you choose. A villa is not an apartment: more windows, stranger window types, larger sizes, a bigger budget and a longer project — and the mistakes cost more.',
    problem: [
      'A house has many windows and many rooms — and it is easy to miss one until the installer is standing in your hallway.',
      'You are comparing three to five suppliers and every quote is laid out differently, so the real differences hide.',
      'Nobody quotes removal, rubbish removal or sill repair — and those are exactly where the budget goes.',
      'When the installer leaves, nothing was written down, so a leak or a stiff sash becomes an argument.',
    ],
    features: [
      'Made for homeowners — not factories, shops or contractors',
      'Built for houses: many rooms, arched and oversized openings, larger budgets',
      'Plan, compare, verify and maintain — the whole project chain',
      'Plain language, no jargon, no form numbering to memorise',
      'Low price — ideal as an add-on to a window quote',
    ],
    included: [
      'Whole-House Window & Door Inventory',
      'Self-Measurement Guide & Photo Annotation Sheet',
      'Material Selection Comparison Sheet',
      'Multi-Supplier Quotation Comparison',
      'Renovation Budget Master',
      'Supplier Question Checklist',
      'Contract Review Checklist',
      'Delivery Acceptance Checklist',
      'Installation Site Acceptance Checklist',
      'Project Progress Tracker',
      'Warranty & Maintenance Log',
      'Pet, Heat & Privacy Selection Sheet',
    ],
    notIncluded: [
      'This is a homeowner planning kit — no factory, trade, production or export forms',
      'The five strategy handbooks — in SKU 04 Global Window & Screen Industry Master Bundle',
    ],
    formDetails: [
      { code: '01', name: 'Whole-House Window & Door Inventory', desc: 'Room by room, window by window — log the location, type, size and existing problem for every opening. This is the list you send to every supplier, and the reason nobody turns up and says "we missed one."' },
      { code: '02', name: 'Self-Measurement Guide & Photo Annotation Sheet', desc: 'How to measure correctly for each window type — double-hung, casement, tilted, arched, sliding and folding doors — with the common errors flagged, plus a photo annotation template so you can show a supplier exactly what you mean.' },
      { code: '03', name: 'Material Selection Comparison Sheet', desc: 'Screen mesh (PET, 304 stainless steel, fibreglass), aluminium profiles, glass (single, double, Low-E, acoustic), colour finishes and privacy options, side by side with what each one costs in money and in maintenance.' },
      { code: '04', name: 'Multi-Supplier Quotation Comparison', desc: 'Compare three to five quotes line by line — unit price, hardware, installation labour, delivery, removal of the old units, warranty length, what is included and what is not.' },
      { code: '05', name: 'Renovation Budget Master', desc: 'Every line a house window project actually costs: removal, aluminium, glass, mesh, hardware, installation, sealing, delivery, tax, and a contingency you set before you start.' },
      { code: '06', name: 'Supplier Question Checklist', desc: 'The questions to put to every window company before you sign — what the warranty covers, which parts are separately warranted, who is responsible if water comes in, how quickly someone comes out, and whether a second visit to adjust the windows is included.' },
      { code: '07', name: 'Contract Review Checklist', desc: 'Read the contract against this list before signing: hidden clauses, deposit and refund terms, delay penalties, material substitution, change-order pricing, rubbish removal, and who owns the drawings if the job stalls.' },
      { code: '08', name: 'Delivery Acceptance Checklist', desc: 'Check the goods the moment they arrive, before the installers start — aluminium, glass, mesh and hardware against your specification. Scratches, dents, warping, wrong colour, missing hardware, wrong sizes.' },
      { code: '09', name: 'Installation Site Acceptance Checklist', desc: 'The on-site sign-off: sealing and silicone, weather sealing, drainage paths, smooth operation, the water test, mesh fit and tension, and the safety check on any opening overlooking a drop or a stair.' },
      { code: '10', name: 'Project Progress Tracker', desc: 'Stage by stage, from the first site visit to the final clean-up: measurement visit, drawings, order confirmation, production, delivery, installation, sign-off — with dates, owners and what is outstanding.' },
      { code: '11', name: 'Warranty & Maintenance Log', desc: 'One record per opening: warranty number, warranty period, hardware replacement, mesh replacement and the annual maintenance reminder — written by window type and room so you can find it years later.' },
      { code: '12', name: 'Pet, Heat & Privacy Selection Sheet', desc: 'The requirement-driven choices: which mesh survives a cat or a dog, what to use in a west-facing sun room, how to deal with street noise and insects, and how to keep the ground floor private without losing the light.' },
    ],
    outcome: [
      'Know exactly which windows you have, and get every supplier quoting the same openings.',
      'Compare three to five quotes on the same lines, and see the real price before you sign.',
      'Check what arrives and what gets installed, on the day — not a week later.',
      'Keep the warranty paperwork findable for as long as the windows last.',
    ],
    whoFor: [
      'Owners of detached houses, villas and self-owned homes',
      'Homeowners in the US, Australia and the UK replacing windows or adding screens',
      'Homeowners upgrading a sunroom, patio or living area',
      'Anyone comparing three to five suppliers and needs a way to compare them honestly',
    ],
    useCases: [
      'Inventory every opening in the house before asking for quotes',
      'Compare three to five suppliers on the same lines',
      'Set a real budget that includes removal, sealing and tax',
      'Run the delivery and installation acceptance checks yourself',
      'Track a multi-batch project and keep the warranty record',
    ],
    faqs: [
      { q: 'Is this actually for homeowners?', a: 'Yes. Every form is filled in by the owner of the house. You use them to plan the project, compare quotes, check what arrives, check what gets installed, and keep the warranty record afterwards. You need no construction or window-industry experience.' },
      { q: 'Is this the same as the homeowner forms in the shop kit?', a: 'No. The shop kit includes four simplified homeowner forms that a supplier hands to its customers as a courtesy. This is the full homeowner version — twelve worksheets covering the whole project from inventory through to warranty, built for houses with many windows, large openings, high budgets and multiple suppliers.' },
      { q: 'My project is only one window. Is this overkill?', a: 'It is designed for whole-house and renovation projects. If you are replacing a single window, worksheets 01, 02, 08 and 09 are the ones you will use, and the rest are there if the project grows.' },
      { q: 'Will the forms tell me which product to buy?', a: 'No, and deliberately so. They show you the trade-offs and the costs so you can compare what different suppliers propose. The product decision stays with you and your supplier.' },
      { q: 'What do I receive after purchase?', a: 'A ZIP with 12 homeowner worksheets plus the license page, each worksheet as a Fillable PDF and a Print-Ready PDF, in both A4 and US Letter.' },
    ],
    buyUrl: payhipCheckout('05'),
    upsell: 'Buying for a business? See SKU 01–04 for dealer, factory and export toolkits.',
    related: [
      { slug: 'complete-archive', relation: 'All five toolkits', note: 'Need the business kits as well? Get all five toolkits in one de-duplicated archive.' },
      { slug: 'shop-operation-kit', relation: 'For the trade', note: 'Installing for clients? SKU 01 covers quotes, scheduling, acceptance and after-sales.' },
    ],
  },
  {
    slug: 'complete-archive',
    code: 'SKU 06',
    name: 'Complete Archive — All 5 Toolkits',
    shortName: '全家桶合集',
    coverLabel: 'Complete Archive',
    price: 347,
    priceLabel: '$347',
    tagline: 'Every toolkit in one bundle — shop operations, factory QC, full-process export, strategy handbooks and homeowner planning. 55 forms and 5 handbooks, each file appearing once.',
    badge: 'All 5 · 60 documents',
    audience: 'Full-service dealers, factory + trade businesses, export companies, teams standardizing every stage',
    formCount: '5 kits · 60 documents',
    hero: '/images/toolkits/complete-archive-2026.webp',
    accent: '#b8860b',
    intro: 'All five toolkits collected into one complete archive — from the shop front desk, through the factory floor and the export desk, to the strategy handbooks and the homeowner. Buy once and own the whole system. The kits are nested (SKU 02 is inside 03, and all three are inside 04), so the archive merges them and every document appears exactly once: 55 business forms and 5 strategy handbooks in a single download.',
    problem: [
      'Your business touches every stage — front desk, factory, export and after-sales — but the records are scattered across different tools.',
      'Buying kits one by one means paying full price for each, and discovering later that you needed the others too.',
      'Nested kits overlap, so a naive bundle ships duplicate files and looks unprofessional.',
    ],
    features: [
      'All five toolkits in a single download',
      '55 forms and 5 strategy handbooks — every file appears once',
      'De-duplicated — nested files appear only once',
      'Lifetime updates across every toolkit',
      'Covers shop, factory, export, sales and homeowner',
    ],
    included: [
      'The 43-form full-process suite (SKU 03) — front desk 13, factory 20, window-specific 7, export desk 3',
      'The 12 homeowner planning worksheets (SKU 05)',
      'Five strategy handbooks — climate-zone material selection, aluminium & mesh comparison, distributor evaluation, SOP overview, digital acquisition playbook',
      'One licence covering every file, in Fillable and Print-Ready PDF, A4 and US Letter',
    ],
    notIncluded: [
      'No physical products — this is a digital download only',
      'No software, accounts, ongoing access or company-specific templates',
    ],
    formDetails: [
      { code: '01', name: 'Local Window & Screen Shop Operation Kit', desc: 'The daily forms a window & screen shop runs on: inquiry, survey, measurement, quote, order, install, acceptance, warranty, after-sales, plus 4 homeowner sheets.' },
      { code: '02', name: 'Small-Medium Factory Production & QC Toolkit', desc: 'A complete production and quality closed loop for any workshop — order review, IQC, FAI, IPQC, FQC/OQC, NCR, 8D, CAPA, ECN, material handling, supplier performance and calibration.' },
      { code: '03', name: 'Large-Scale Window Factory Full-Process Management Suite', desc: 'Everything in SKU 02 plus seven window-specific production records and three export desk records — container loading, claims and multi-project tracking.' },
      { code: '04', name: 'Global Window & Screen Industry Master Bundle', desc: 'Everything in SKU 03 plus five strategy handbooks — climate-zone material selection, aluminium and mesh comparison, dealer evaluation, SOP overview and a full digital acquisition playbook.' },
      { code: '05', name: 'Homeowner Window & Screen DIY Planning Kit', desc: 'Twelve homeowner worksheets for house projects — whole-home inventory, self-measurement, material selection, multi-supplier comparison, budget master, contract review, delivery and installation acceptance, warranty log.' },
    ],
    outcome: [
      'One archive covers every stage — front desk, factory, export, sales and customer.',
      '55 forms, 5 handbooks, one download — every file appears exactly once.',
      'Room to grow: start with one stage and already own the rest.',
    ],
    whoFor: [
      'Full-service window & screen dealers',
      'Factory-plus-trade and export businesses',
      'Teams standardizing the whole workflow at once',
    ],
    useCases: [
      'Standardize the entire business on one document set',
      'Get every kit now and grow into them over time',
      'Avoid duplicate files from overlapping kits',
    ],
    faqs: [
      { q: 'Is this really all five toolkits?', a: 'Yes. You get SKU 01 through SKU 05 in full. Where kits overlap (02 is inside 03, both inside 04), files are included once — nothing is duplicated.' },
      { q: 'How is this different from SKU 04 alone?', a: 'SKU 04 covers the factory, the export chain and the strategy handbooks. The archive additionally includes the shop operations kit (01) and the homeowner planning kit (05) — the front desk and the end customer too.' },
      { q: 'How is the archive priced against the single kits?', a: 'The archive is $347. Bought one at a time the five kits list at $97 + $147 + $247 + $297 + $27. The archive costs less than the full-process suite plus the homeowner kit alone, and it is the only way to get the shop and homeowner lines without buying a factory suite you may not need.' },
      { q: 'Do I get future updates?', a: 'Yes. Lifetime access to updates across all five toolkits. Re-download any time from your Payhip account.' },
      { q: 'What do I receive after purchase?', a: 'A de-duplicated set of every document as a Fillable PDF and a Print-Ready PDF, in A4 and US Letter.' },
    ],
    buyUrl: payhipCheckout('06'),
    upsell: 'Already own one kit? The archive is the only bundle that includes the shop and homeowner lines alongside the factory suite.',
  },
];

/**
 * 阶梯包含关系（用于总览页对比表与升级引导）
 * 新矩阵：SKU02 ⊂ SKU03 ⊂ SKU04 为一条升级阶梯；
 *         SKU01（经销商/安装）与 SKU05（业主 DIY）为两条独立产品线；
 *         SKU06 全家桶包含全部五套（去重）。
 */
export const COMPARISON = [
  { feature: 'Shop operations forms (13)', s1: true,  s2: false, s3: true,  s4: true,  s5: false, s6: true },
  { feature: 'Factory production & QC forms (20)', s1: false, s2: true,  s3: true,  s4: true,  s5: false, s6: true },
  { feature: 'Window-specific production forms (7)', s1: false, s2: false, s3: true,  s4: true,  s5: false, s6: true },
  { feature: 'Export desk records (3)', s1: false, s2: false, s3: true,  s4: true,  s5: false, s6: true },
  { feature: 'Strategy handbooks (5)', s1: false, s2: false, s3: false, s4: true,  s5: false, s6: true },
  { feature: 'Homeowner planning worksheets (12)', s1: false, s2: false, s3: false, s4: false, s5: true,  s6: true },
];

export function getToolkit(slug: string) {
  return TOOLKITS.find((t) => t.slug === slug);
}
