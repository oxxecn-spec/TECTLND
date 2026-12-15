/**
 * Toolkits 展示数据 —— 数字产品（可下载表单包）销售页专用
 *
 * 【边界说明】本文件属于「展示层」，不参与 Sveltia CMS 管理，
 * 与 src/content（后台内容）、src/data/countries.json 等后台数据完全隔离。
 * 数字产品销售文案集中在此，改这里即改全站 toolkits 页面，不触碰后台。
 *
 * 【文案来源】全部基于用户提供的 5 份 SKU 原始文案深度改写为英文营销文案：
 *   01 全球通用门窗相关登记表格包 / 02 工厂生产&品控表单 /
 *   03 规模化门窗工厂 / 04 全球门窗行业终极合集包营销级方案 /
 *   05 业主自用决策工具包
 *
 * 【Payhip 链接】buyUrl 为 Payhip 托管结账地址（MoR 代收 VAT/GST + 自动交付 ZIP）。
 * 上线前请将每个 SKU 的 buyUrl 替换为真实的 Payhip 商品链接。
 */

export interface FormDetail {
  code: string;          // 表单编号 "01"
  name: string;          // 英文表单名
  desc: string;          // 深度功能说明（改写自原始文案）
}

export interface Toolkit {
  slug: string;          // URL 后缀：/toolkits/{slug}
  code: string;          // SKU 编号展示
  name: string;          // 对外产品名
  shortName: string;     // 中文简称（内部参考）
  coverLabel: string;    // 封面英文短标签（面向全球站点展示）
  price: number;
  priceLabel: string;
  tagline: string;       // 一句话价值主张
  badge: string;         // 卡片/首屏角标
  audience: string;      // 目标客群
  formCount: string;     // 表单数量描述
  hero: string;          // 主视觉（可用占位或图片路径）
  accent: string;        // 主题色
  intro: string;         // 深度导语（首屏下方）
  problem: string[];     // 痛点（3条，来自原文场景）
  features: string[];    // 核心卖点
  included: string[];    // 包含内容（逐项）
  notIncluded?: string[];// 明确不含（用于升级引导）
  formDetails: FormDetail[]; // 逐表单深度说明
  outcome: string[];     // 使用收益（3条）
  officialCopy?: string; // 官方可直接复制文案（SKU03）
  excludedDocs?: string[];// 明确不含的文档（SKU03）
  guides?: Array<{       // 手册清单（SKU04）
    code: string;
    name: string;
    desc: string;
    chapters?: Array<{ title: string; points: string[] }>; // 第5本五章大纲
  }>;
  contrast?: {           // 别墅业主 vs 普通业主（SKU05）
    villa: string[];
    apartment: string[];
  };
  whoFor: string[];      // 适用对象
  useCases: string[];    // 使用场景
  faqs: Array<{ q: string; a: string }>;
  buyUrl: string;        // Payhip 结账链接
}

// Payhip 占位域名，上线前替换为真实商品链接
const PAYHIP = 'https://payhip.com/b/REPLACE-ME';

export const TOOLKITS: Toolkit[] = [
  {
    slug: 'shop-operation-kit',
    code: 'SKU 01',
    name: 'Local Window & Screen Shop Operation Kit',
    shortName: '门店运营包',
    coverLabel: 'Shop Forms',
    price: 97,
    priceLabel: '$97',
    tagline: 'Run your shop from first inquiry to final after-sales with 13 ready-to-use forms.',
    badge: 'Start here',
    audience: 'Window & screen shops, renovation contractors, building-material dealers',
    formCount: '13 forms',
    hero: '/images/toolkits/kit-01.svg',
    accent: '#3b82f6',
    intro: "A global, business-ready record system for window & screen shops, renovation contractors and building-material dealers. It covers the entire front-end workflow — inquiry, survey, measurement, quotation, order, installation, acceptance, warranty and after-sales — and adds four homeowner self-use forms you can hand straight to clients.",
    problem: [
      "Inquiries live in someone's head, on a sticky note or in a chat thread — until one quietly disappears.",
      "Quotes go out in different formats, so customers compare your numbers with someone else's paperwork.",
      "Warranty and after-sales promises get remembered, not recorded — and that is where disputes start.",
    ],
    features: [
      '9 front-office forms covering the full job lifecycle, from inquiry to after-sales',
      '4 homeowner self-use forms bundled for professional client handouts',
      'Fillable PDF + Print-Ready PDF, in A4 + US Letter, mm/inch dual units',
      'Neutral, unbranded layout with [Your Business Name] placeholder — no MBORMC branding inside',
    ],
    included: [
      '01 Customer Inquiry Log',
      '02 Site Survey Inspection Form',
      '03 On-site Measurement Record',
      '04 Quotation Form',
      '05 Customer Order Confirmation',
      '06 Installation Appointment Log',
      '07 Site Delivery Acceptance Form',
      '08 Warranty Registration Form',
      '09 After-sales Service Support Ticket',
      '10 Homeowner Self Audit Form',
      '11 Homeowner DIY Measurement Record',
      '12 Homeowner Risk Priority Assessment Sheet',
      '13 Homeowner Project Action Plan',
    ],
    notIncluded: [
      'Factory production QC forms (14–20) — in SKU 02',
      'Export / large-scale operations (21–26) — in SKU 03',
      'Reference handbooks & SOP — in SKU 04',
    ],
    formDetails: [
      { code: '01', name: 'Customer Inquiry Log', desc: 'Capture every lead in one place — contact details, source, window/screen type, rough size and follow-up status — so no inquiry is ever lost.' },
      { code: '02', name: 'Site Survey Inspection Form', desc: 'Record opening conditions, access, structure and on-site constraints before you commit to a quote or a measurement.' },
      { code: '03', name: 'On-site Measurement Record', desc: 'A structured sheet for width/height/diagonal readings across multiple openings, with mm/inch fields and space for photos.' },
      { code: '04', name: 'Quotation Form', desc: 'Present a clean, itemised quote — profile, glass, mesh, hardware and labour — that looks professional and is easy to approve.' },
      { code: '05', name: 'Customer Order Confirmation', desc: 'Lock in specs, price, deposit, lead time and scope in writing before production starts, so everyone agrees on the same order.' },
      { code: '06', name: 'Installation Appointment Log', desc: 'Schedule crews, confirm access and track reschedules with a simple, shareable appointment record.' },
      { code: '07', name: 'Site Delivery Acceptance Form', desc: 'Let the customer sign off on goods, quantity and visible condition at delivery — a clear handover point.' },
      { code: '08', name: 'Warranty Registration Form', desc: 'Register warranty terms, start date and covered items per order, so claims later are quick to verify.' },
      { code: '09', name: 'After-sales Service Support Ticket', desc: 'Log, assign and close post-installation issues with a traceable ticket instead of scattered messages.' },
      { code: '10', name: 'Homeowner Self Audit Form', desc: 'A four-form client handout set that helps homeowners inspect their own windows and screens before you visit.' },
      { code: '11', name: 'Homeowner DIY Measurement Record', desc: 'A plain-language measurement sheet a homeowner can complete themselves, reducing back-and-forth.' },
      { code: '12', name: 'Homeowner Risk Priority Assessment Sheet', desc: 'Helps clients rank what needs fixing first — leak, damage, safety or appearance.' },
      { code: '13', name: 'Homeowner Project Action Plan', desc: 'A one-page plan that turns a list of problems into an ordered, trackable to-do list.' },
    ],
    outcome: [
      'One consistent record from the first inquiry to the final after-sales ticket.',
      'Hand homeowners a professional self-audit instead of a page of scribbled notes.',
      'Settle warranty discussions with a signed document, not a memory.',
    ],
    whoFor: [
      'Local window & screen retail shops',
      'Renovation & installation contractors',
      'Building-material and hardware dealers',
    ],
    useCases: [
      'Standardize how your team logs inquiries and quotes jobs',
      'Hand homeowners a clean self-audit + measurement sheet',
      'Keep warranty and after-sales records in one place',
    ],
    faqs: [
      { q: 'What do I receive after purchase?', a: 'A ZIP containing 14 PDFs (13 business forms + 1 license/disclaimer), each in Fillable and Print-Ready versions, in both A4 and US Letter.' },
      { q: 'Can I put my own brand on the forms?', a: 'Yes. Every form has a [Your Business Name] placeholder and a neutral header — no MBORMC branding inside the PDFs.' },
      { q: 'Which units are supported?', a: 'Both millimetres (mm) and inches (inch) are supported throughout.' },
    ],
    buyUrl: `${PAYHIP}?sku=01`,
  },
  {
    slug: 'factory-qc-kit',
    code: 'SKU 02',
    name: 'Small/Medium Factory Production QC Toolkit',
    shortName: '工厂品控包',
    coverLabel: 'Factory QC',
    price: 167,
    priceLabel: '$167',
    tagline: 'Everything in SKU 01, plus 7 production-QC forms for factories with their own workshop.',
    badge: 'For factories',
    audience: 'Small-to-medium window & screen fabrication factories',
    formCount: '20 forms',
    hero: '/images/toolkits/kit-02.svg',
    accent: '#22c55e',
    intro: 'Built for small and medium window & screen fabricators that run their own workshop. This toolkit keeps all 13 front-office and homeowner forms from SKU 01, then adds seven dedicated production-quality forms — from incoming material to the finished goods sign-off.',
    problem: [
      "Material arrives, gets mixed into a batch, and nobody can trace which supplier it came from.",
      'Pet-screen mesh is assembled by habit — with no inspection record when a customer claims the screen failed.',
      "Final checks stay 'visual' and undocumented, so rework becomes guesswork.",
    ],
    features: [
      'Complete SKU 01 shop forms (01–13) included',
      '7 new factory QC forms: IQC → work order → cutting → assembly → pet-screen inspection → hardware → final inspection',
      'Fillable PDF + Print-Ready PDF, A4 + US Letter, mm/inch dual units',
      'Neutral, unbranded layout with [Your Business Name] placeholder',
    ],
    included: [
      'All 13 forms from SKU 01 Shop Kit (01–13)',
      '14 Incoming Material IQC Inspection Sheet',
      '15 Production Work Order',
      '16 Cutting Process Record',
      '17 Window Assembly Process Checklist',
      '18 Pet Screen Mesh Assembly Inspection Log',
      '19 Hardware Parts Check List',
      '20 Finished Goods Final QC Inspection Form',
    ],
    notIncluded: [
      'Export / large-scale operations, container loading, multi-project forms (in SKU 03)',
      'Reference handbooks & SOP documents (in SKU 04)',
    ],
    formDetails: [
      { code: '14', name: 'Incoming Material IQC Inspection Sheet', desc: 'Inspect aluminium profile, mesh and hardware the moment material arrives — supplier, batch, quantity and pass/reject — before anything enters production.' },
      { code: '15', name: 'Production Work Order', desc: 'Turn a confirmed order into a clear workshop instruction: specs, quantities, assigned line, due date and sign-off at each stage.' },
      { code: '16', name: 'Cutting Process Record', desc: 'Log cutting lengths, quantities, operator and date so material usage is traceable and off-cuts are accounted for.' },
      { code: '17', name: 'Window Assembly Process Checklist', desc: 'A step-by-step assembly check — frame join, corner strength, glazing, gaskets and hardware fit — signed at each step.' },
      { code: '18', name: 'Pet Screen Mesh Assembly Inspection Log', desc: 'A dedicated check for pet-resistant mesh: mesh type, tension, spline fit and edge finishing, recorded before the sash is closed.' },
      { code: '19', name: 'Hardware Parts Check List', desc: 'Verify every hinge, lock, handle and roller against the order list so nothing is missed before packing.' },
      { code: '20', name: 'Finished Goods Final QC Inspection Form', desc: 'The last gate before shipping — dimensions, appearance, opening function and packaging, with a named inspector and result.' },
    ],
    outcome: [
      'Trace quality from incoming material all the way to finished goods.',
      'Give pet-screen assembly a documented inspection instead of a visual guess.',
      'Cut rework by catching hardware and finalQC issues on paper first.',
    ],
    whoFor: ['Small & medium window/screen factories with own workshop', 'Production managers who need traceable QC records'],
    useCases: [
      'Track quality from incoming material to finished product',
      'Standardize pet-screen assembly inspection',
      'Reduce rework with documented hardware and final checks',
    ],
    faqs: [
      { q: 'Does this include the shop forms?', a: 'Yes — SKU 02 includes all 13 forms from SKU 01 Shop Kit plus 7 new factory QC forms (20 total).' },
      { q: 'Does it include export / container forms?', a: 'No. Batch production, container loading and supplier evaluation are in SKU 03. Upgrade any time.' },
    ],
    buyUrl: `${PAYHIP}?sku=02`,
  },
  {
    slug: 'large-scale-factory-suite',
    code: 'SKU 03',
    name: 'Large Scale Window Factory Full Process Management Suite',
    shortName: '规模化工厂全流程包',
    coverLabel: 'Export Suite',
    price: 247,
    priceLabel: '$247',
    tagline: 'The full 26-form suite for export-oriented factories and multi-project operations.',
    badge: 'For export',
    audience: 'Large factories, export traders, multi-project engineering firms',
    formCount: '26 forms',
    hero: '/images/toolkits/kit-03.svg',
    accent: '#eab308',
    intro: 'For large-scale factories, import/export traders and companies running many projects at once. It includes all 20 forms from SKU 01 and SKU 02, then adds six export and scale-management forms covering batch production, samples, suppliers, container loading, claims/rework and multi-project overview.',
    problem: [
      'A big export order is split into batches — and nobody has one log that ties batches, work orders and quantities together.',
      'Bulk goods drift away from the approved sample, and there is no signed record to prove which configuration was agreed.',
      'Container loading relies on memory, so overseas shipments risk missing or wrong items.',
    ],
    features: [
      'Everything in SKU 01 (13) + SKU 02 (7), plus 6 export & scale forms (21–26)',
      'Batch tracking, sample confirmation, supplier review, container loading, claim/rework, multi-project summary',
      'Built for export trade: container/loading docs, claim-rework logs, supplier scoring',
      'Fillable PDF + Print-Ready PDF, A4 + US Letter, unbranded',
    ],
    included: [
      'All 13 forms from SKU 01 Shop Kit',
      'All 7 forms from SKU 02 Factory QC Kit',
      '21 Batch Production Tracking Log',
      '22 Sample Confirmation Form',
      '23 Supplier Evaluation Record',
      '24 Container Loading Checklist (export core)',
      '25 Claim & Rework Management Form',
      '26 Multi-project Order Summary Log',
    ],
    notIncluded: [
      'Industry reference handbooks & SOP documents — available in SKU 04 Master Bundle',
    ],
    formDetails: [
      { code: '21', name: 'Batch Production Tracking Log', desc: 'Record batch number, linked work orders, start/finish times and good vs defective counts — built for large orders and export batches scheduled in waves.' },
      { code: '22', name: 'Sample Confirmation Form', desc: 'Log sample number, profile/mesh/glass configuration, appearance and colour, then capture the client signature — so bulk goods cannot quietly diverge from the sample.' },
      { code: '23', name: 'Supplier Evaluation Record', desc: 'Score profile, mesh and hardware suppliers across delivery, quality, after-sales and price, giving you a clear basis for keeping or replacing a vendor.' },
      { code: '24', name: 'Container Loading Checklist', desc: 'The export core form: container and seal numbers, packing list, carton count, weight, protection checks and loading photos — preventing missing or wrong items on ocean shipments.' },
      { code: '25', name: 'Claim & Rework Management Form', desc: 'Track customer claims, defect judgement, rework plan, cost and closure in one loop, distinguishing incoming-material, production and installation causes.' },
      { code: '26', name: 'Multi-project Order Summary Log', desc: 'One page to see every client project — work orders, status, deadlines and payment status — when a single factory runs many jobs in parallel.' },
    ],
    outcome: [
      'Manage batch production and container loading for overseas orders on paper that travels with the goods.',
      'Evaluate suppliers across delivery, quality, price and service with a repeatable score.',
      'Get a global view of every project order, deadline and payment in one log.',
    ],
    officialCopy: "This suite includes ALL forms from SKU 01 Shop Kit + SKU 02 Factory QC Kit, plus batch-production tracking, sample confirmation, supplier review, container loading checklist, claim-rework log and multi-project summary for export-oriented large factories & trade businesses. Industry reference handbooks & SOP documents are NOT included — please upgrade to SKU 04 Master Bundle for those reference materials.",
    excludedDocs: [
      'Global Climate Zone Material Selection Guide',
      'Aluminium & Mesh Material Comparison Handbook',
      'Distributor Partner Evaluation Template',
      'Standard Operation Procedure Overview',
    ],
    whoFor: [
      'Large-scale window & screen factories',
      'Export / import trading companies',
      'Companies running many projects in parallel',
    ],
    useCases: [
      'Manage batch production and container loading for overseas orders',
      'Evaluate suppliers across delivery, quality, price and service',
      'Get a global overview of all project orders, deadlines and payments',
    ],
    faqs: [
      { q: 'Is this for export businesses?', a: 'Yes. Forms 21–26 cover batch production, sample approval, container loading, claims/rework and multi-project summary — the core export scenarios.' },
      { q: 'Are the reference handbooks included?', a: 'No. Climate/material guides and SOP documents are only in SKU 04 Master Bundle.' },
      { q: 'Does it include SKU 01 and SKU 02?', a: 'Yes. SKU 03 fully contains all 13 shop forms and all 7 factory QC forms, plus 6 new export forms — 26 in total.' },
    ],
    buyUrl: `${PAYHIP}?sku=03`,
  },
  {
    slug: 'master-bundle',
    code: 'SKU 04',
    name: 'Global Window & Screen Industry Master Bundle',
    shortName: '行业大师合集包',
    coverLabel: 'Master Bundle',
    price: 347,
    priceLabel: '$347',
    tagline: 'Everything we make — 26 business forms plus 5 strategy handbooks and the digital acquisition playbook.',
    badge: 'Best value',
    audience: 'Distributors, established contractors, industry professionals',
    formCount: '26 forms + 5 guides',
    hero: '/images/toolkits/kit-04.svg',
    accent: '#ec4899',
    intro: 'The complete MBORMC library. You get all 26 fillable business forms from SKUs 01–03, plus five reading-type reference handbooks — including the Dealer Digital Acquisition Playbook, a hands-on guide to social media, short video, SEO and lead conversion written for window & screen businesses that want to grow globally.',
    problem: [
      'You know the product, but not how to pick the right profile and mesh for a hot, humid or coastal market.',
      'You have forms on the floor, but no playbook for finding customers online in a new country.',
      'New staff learn by shadowing someone — there is no written SOP to hand them.',
    ],
    features: [
      'All 26 business forms from SKU 01 + 02 + 03',
      '5 reference handbooks (reading guides, not fillable forms)',
      'Includes the Dealer Digital Acquisition Playbook — social, SEO, short video, lead conversion SOP',
      'The complete MBORMC toolkit — best value',
    ],
    included: [
      'All 26 business forms (SKU 01 + 02 + 03)',
      '01 Global Climate Zone Material Selection Guide',
      '02 Aluminium & Mesh Material Comparison Handbook',
      '03 Distributor Partner Evaluation Template',
      '04 Standard Operation Procedure Overview',
      '05 Window & Screen Dealer Digital Acquisition Playbook',
    ],
    whoFor: [
      'Distributors and long-term contractors',
      'Factory owners who want the full reference library',
      'Teams building a global dealer network',
    ],
    useCases: [
      'One purchase covers every form and every guide we offer',
      'Use the digital playbook to run social media and short-video lead generation',
      'Onboard new staff with the full SOP and material guides',
    ],
    formDetails: [],
    outcome: [
      'One purchase covers every form and every guide in the MBORMC range.',
      'Use the digital playbook to run social media and short-video lead generation.',
      'Onboard new staff with written SOPs and material-selection guides.',
    ],
    guides: [
      { code: '01', name: 'Global Climate Zone Material Selection Guide', desc: 'Match profile and mesh choices to climate — cold, hot, humid, coastal — so you specify correctly for any market.' },
      { code: '02', name: 'Aluminium & Mesh Material Comparison Handbook', desc: 'Side-by-side comparison of aluminium profiles and mesh types (PET, 304 stainless, fibreglass) for confident material decisions.' },
      { code: '03', name: 'Distributor Partner Evaluation Template', desc: 'Score and select overseas distributors on coverage, capacity, service and brand fit.' },
      { code: '04', name: 'Standard Operation Procedure Overview', desc: 'A written SOP overview from inquiry to delivery — the backbone for training and consistent execution.' },
      {
        code: '05',
        name: 'Window & Screen Dealer Digital Acquisition Playbook',
        desc: 'A strategy + templates + topic library + SOP manual — written for window & screen people who are new to overseas social media. Take it and do the work, not just read theory.',
        chapters: [
          { title: 'Chapter 1 — Business Positioning & Buyer Persona', points: ['B2B vs B2C business goals', 'Market differences: North America, Australia, Middle East, Europe', 'Pain-point lists: homeowners, dealers, wholesalers'] },
          { title: 'Chapter 2 — Platform Selection Guide', points: ['Google & Google Business Profile — local SEO and reviews', 'YouTube & Shorts — tutorials plus clips', 'Instagram Reels / Facebook — before-and-after for owners', 'TikTok — real installs, workshop and pain-point demos', 'LinkedIn — B2B dealer and factory decision-makers'] },
          { title: 'Chapter 3 — Short Video Content System (core)', points: ['4 content lanes: pain-point, before/after, factory craft, case study', 'Script template: 3-second hook + body + CTA', '50+ ready-made video topics', 'Hashtag strategy by market; phone-only filming and consent reminders'] },
          { title: 'Chapter 4 — Website & Lead Conversion SOP', points: ['Minimum page set for a small dealer website', 'A/B/C lead grading', 'Follow-up message/email SOP and cadence', 'Quotation and sample-invitation scripts'] },
          { title: 'Chapter 5 — Operation Calendar & Risk Warning', points: ['Weekly & monthly scheduling templates', 'Zero-budget vs small-paid budgets', 'Pitfalls: bans, copyright, portrait rights, ad keywords', 'KPIs that matter: inquiries and quote requests, not views'] },
        ],
      },
    ],
    faqs: [
      { q: 'How is this different from SKU 03?', a: 'SKU 04 includes all 26 forms from SKU 03 plus 5 reference handbooks, including the digital acquisition playbook.' },
      { q: 'Are the handbooks fillable forms?', a: 'No — they are reading-type strategy documents (PDF), not fillable business forms.' },
      { q: 'What does the digital playbook cover?', a: 'Five chapters: positioning, platform selection, a short-video content system, website/lead conversion SOP, and an operation calendar with risk warnings.' },
    ],
    buyUrl: `${PAYHIP}?sku=04`,
  },
  {
    slug: 'homeowner-diy-kit',
    code: 'SKU 05',
    name: 'Homeowner Window & Screen DIY Planning Kit',
    shortName: '业主 DIY 决策包',
    coverLabel: 'Homeowner Kit',
    price: 27,
    priceLabel: '$27',
    tagline: 'The complete 11-form planning kit for villa owners — not the simplified handout forms in SKU 01.',
    badge: 'For homeowners',
    audience: 'Villa / self-owned-home owners (US, AU, UK)',
    formCount: '11 forms',
    hero: '/images/toolkits/kit-05.svg',
    accent: '#8b5cf6',
    intro: 'A decision and project-management kit for owners of detached houses and self-owned homes in the US, Australia and the UK — for renovations, window replacement, new screens, pet screens and sunroom glazing. Unlike the four simple handout forms in SKU 01, this is the complete villa-owner edition built for bigger, messier projects.',
    problem: [
      'A villa has many windows and mixed types — double-hung, casement, arched, patio and folding doors — and it is easy to miss one when requesting quotes.',
      'The budget is high, so you worry about being overcharged, material substitutions and short warranties.',
      'The project runs in phases with 3–5 vendors — and you still need warranty and maintenance records years later.',
    ],
    contrast: {
      villa: [
        'Many rooms and mixed window types — double-hung, casement, arched, moon windows, patio/folding doors, sunrooms',
        'Higher budget — keen to avoid overcharging, fake materials and short warranties',
        'Personal needs: pets, west sun, mosquitoes, privacy, noise',
        'Long project, multiple batches, several vendors to track',
        'Long-term upkeep: screen replacement and hardware checks',
      ],
      apartment: [
        'Few openings, often one standard window type',
        'Smaller budget and simpler scope',
        'Fewer custom requirements',
        'Short project, usually one contractor',
        'Basic maintenance only',
      ],
    },
    features: [
      '11 homeowner-focused forms for whole-house window & screen projects',
      'Built for villa scenarios: many rooms, mixed window types, multiple vendors, long timelines',
      'Whole-house inventory, DIY measurement, material comparison, vendor bidding, budget, acceptance, warranty log',
      'Fillable PDF + Print-Ready PDF, A4 + US Letter',
    ],
    included: [
      '01 Whole House Window & Screen Inventory Sheet',
      '02 DIY Measurement Record & Guide',
      '03 Material Option Comparison Sheet',
      '04 Multiple Vendor Quotation Comparison',
      '05 Renovation Budget Planner',
      '06 Contract & Vendor Question Checklist',
      '07 Goods Delivery Inspection Checklist',
      '08 Installation On-site Acceptance Checklist',
      '09 Project Timeline Tracker',
      '10 Warranty & Annual Maintenance Log',
      '11 Pet / Heat / Privacy Screen Selector',
    ],
    notIncluded: [
      'This is the homeowner complete edition — distinct from the 4 simplified homeowner forms bundled in SKU 01',
    ],
    formDetails: [
      { code: '01', name: 'Whole House Window & Screen Inventory Sheet', desc: 'Log every room and every window/door position, type and current issue — so you can send one complete list to vendors and never miss an opening.' },
      { code: '02', name: 'DIY Measurement Record & Guide', desc: 'Measurement points for different types — arched, tilted, large patio doors — plus a photo-annotation template to avoid size errors.' },
      { code: '03', name: 'Material Option Comparison Sheet', desc: 'Compare mesh (PET pet-proof, 304 stainless, fibreglass), aluminium and glass (single/double, Low-E, acoustic), colours and privacy options.' },
      { code: '04', name: 'Multiple Vendor Quotation Comparison', desc: 'Villa projects often ask 3–5 window companies at once — compare unit price, accessories, installation, freight, warranty and demolition side by side.' },
      { code: '05', name: 'Renovation Budget Planner', desc: 'Track demolition, aluminium, glass, mesh, hardware, installation, sealing, freight, tax and a contingency reserve in one budget.' },
      { code: '06', name: 'Contract & Vendor Question Checklist', desc: 'Hidden clauses, refunds, delay penalties, material changes and debris removal — plus the key questions to ask about warranty scope and service.' },
      { code: '07', name: 'Goods Delivery Inspection Checklist', desc: 'Check aluminium, glass, mesh and hardware on arrival, and note scratches or deformation before installation begins.' },
      { code: '08', name: 'Installation On-site Acceptance Checklist', desc: 'Sealant, sealing, drainage, smooth operation, water-leak test, screen fit and fall-protection — a full on-site acceptance record.' },
      { code: '09', name: 'Project Timeline Tracker', desc: 'Follow every stage: survey → drawings → order → production → shipping → installation → close-out, with dates and notes.' },
      { code: '10', name: 'Warranty & Annual Maintenance Log', desc: 'Record warranty numbers per window, hardware and screen replacements, and set yearly maintenance reminders.' },
      { code: '11', name: 'Pet / Heat / Privacy Screen Selector', desc: 'Choose the right solution for cats and dogs, west-facing sun, street noise and ground-floor privacy.' },
    ],
    outcome: [
      'Inventory every window and door before requesting a single quote.',
      'Compare 3–5 vendors side by side on price, warranty and scope.',
      'Track a long, multi-batch renovation from survey to final acceptance.',
    ],
    whoFor: [
      'Villa & self-owned-home owners in the US, Australia and UK',
      'Owners renovating, replacing windows or adding screens',
      'Households with pets, west sun, privacy or noise needs',
    ],
    useCases: [
      'Inventory every window and door before requesting quotes',
      'Compare 3–5 vendors side by side on price, warranty and scope',
      'Track a long, multi-batch renovation from survey to final acceptance',
    ],
    faqs: [
      { q: 'How is this different from the homeowner forms in SKU 01?', a: 'SKU 01 bundles 4 simplified homeowner handout forms. This kit is the complete 11-form edition built for villa owners — inventory, measurement, comparison, budget, acceptance and maintenance.' },
      { q: 'Is this for merchants or homeowners?', a: 'Homeowners. It is a personal decision and project-management kit, not a business form pack.' },
    ],
    buyUrl: `${PAYHIP}?sku=05`,
  },
];

/** 阶梯包含关系（用于总览页对比表与升级引导） */
export const COMPARISON = [
  { feature: 'Shop forms (01–13)', s1: true, s2: true, s3: true, s4: true, s5: false },
  { feature: 'Factory QC forms (14–20)', s1: false, s2: true, s3: true, s4: true, s5: false },
  { feature: 'Export / scale forms (21–26)', s1: false, s2: false, s3: true, s4: true, s5: false },
  { feature: 'Reference handbooks (5)', s1: false, s2: false, s3: false, s4: true, s5: false },
  { feature: 'Homeowner complete kit (11)', s1: false, s2: false, s3: false, s4: false, s5: true },
];

export function getToolkit(slug: string) {
  return TOOLKITS.find((t) => t.slug === slug);
}
