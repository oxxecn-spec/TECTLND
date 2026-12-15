/**
 * Toolkits 展示数据 —— 数字产品（可下载表单包）销售页专用
 *
 * 【边界说明】本文件属于「展示层」，不参与 Sveltia CMS 管理，
 * 与 src/content（后台内容）、src/data/countries.json 等后台数据完全隔离。
 * 数字产品销售文案集中在此，改这里即改全站 toolkits 页面，不触碰后台。
 *
 * 【文案来源】基于用户最新提供的 5 套数字产品包文案（2026-12）完整重写：
 *   SKU01 Dealer & Installer Management Suite ....... $97  (8 forms)
 *   SKU02 Universal Factory ISO QC Toolkit .......... $167 (23 forms + 1 license)
 *   SKU03 Large-Scale Window Factory Full-Process ... $247 (inherits SKU02 + W01-W08 + E01-E09 = 41)
 *   SKU04 Global Window & Screen Industry Master .... $347 (SKU03 全部 + 5 本 Reference Guides)
 *   SKU05 Homeowner DIY Window & Screen Kit ......... $27  (6 forms)
 *   SKU06 Complete Archive (all 5 bundled) .......... $497 (de-duplicated, save $388 / 44%)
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
  '02': 'K1qh2', // SKU 02 Small-Medium Factory Production & QC Toolkit · $167
  '03': 'rYKV0', // SKU 03 Large-Scale Window Factory Full-Process Management Suite · $247
  '04': 'lyNP6', // SKU 04 Global Window & Screen Industry Master Bundle · $347
  '05': 'PiEtl', // SKU 05 Homeowner Window & Screen DIY Planning Kit · $27
  '06': 'mw13Z', // SKU 06 Complete Archive — All 5 Toolkits · $497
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
  // 纯 key
  return `${PAYHIP_STORE}/buy?link=${raw}`;
}

export const TOOLKITS: Toolkit[] = [
  {
    slug: 'shop-operation-kit',
    code: 'SKU 01',
    name: 'Shop Operations Kit',
    shortName: '经销商与安装管理包',
    coverLabel: 'Shop Kit',
    price: 97,
    priceLabel: '$97',
    tagline: 'All-in-one document templates for window & door traders, dealers and installation teams — no factory QC forms.',
    badge: 'Start here',
    audience: 'Window & door traders, dealers, local installation teams, resellers',
    formCount: '8 forms',
    hero: '/images/toolkits/shop-operation-kit.webp',
    accent: '#3b82f6',
    intro: 'Built for window & door trading merchants, dealers and local installation teams — not factories. It focuses on the work a sales-and-install business actually does: inquiry, quotation, site measurement, installation scheduling, acceptance and after-sales. No complex production inspection forms. Perfect for trading companies and installation contractors who do not run a manufacturing workshop.',
    problem: [
      'Inquiries, quotes and installation dates live in chat threads and sticky notes — until a job quietly slips through the cracks.',
      'Deposit and balance payments are remembered, not recorded — and that is where client disputes start.',
      'After a job is done, there is no clean record of the acceptance or the follow-up, so repeat business is left to chance.',
    ],
    features: [
      'Designed for traders and installers — not factories',
      'Simple, lightweight and easy for sales and install teams to use',
      'Supports custom window, screen, folding door and fence businesses',
      'Editable fillable PDF, ready to use with overseas customers',
      'No complicated production inspection forms',
    ],
    included: [
      'Customer Inquiry Form',
      'Site Measurement Sheet',
      'Quotation / Quote Record',
      'Installation Schedule Log',
      'Installation Confirmation & Acceptance Form',
      'After-sales Service Record',
      'Deposit & Balance Payment Receipt Template',
      'Customer Follow-up Log',
    ],
    notIncluded: [
      'Factory production QC forms — in SKU 02 Universal Factory ISO QC Toolkit',
      'Window-specific technical sheets & export documents — in SKU 03',
      'Sales & marketing templates — in SKU 04',
    ],
    formDetails: [
      { code: '01', name: 'Customer Inquiry Form', desc: 'Capture every lead in one place — contact details, window/screen type, rough size and follow-up status — so no inquiry is ever lost.' },
      { code: '02', name: 'Site Measurement Sheet', desc: 'A structured sheet for width, height and diagonal readings across openings, with mm/inch fields and space for photos.' },
      { code: '03', name: 'Quotation / Quote Record', desc: 'Present a clean, itemised quote — profile, glass, mesh, hardware and labour — that is easy for a customer to approve.' },
      { code: '04', name: 'Installation Schedule Log', desc: 'Plan crews, confirm site access and track reschedules with a simple, shareable schedule.' },
      { code: '05', name: 'Installation Confirmation & Acceptance Form', desc: 'Let the customer sign off on the finished installation — a clear handover point that prevents disputes.' },
      { code: '06', name: 'After-sales Service Record', desc: 'Log, assign and close post-installation issues with a traceable record instead of scattered messages.' },
      { code: '07', name: 'Deposit & Balance Payment Receipt Template', desc: 'Record deposits, balances and payment dates in writing — a clean paper trail for every order.' },
      { code: '08', name: 'Customer Follow-up Log', desc: 'Track every follow-up so you can turn completed jobs into repeat and referral business.' },
    ],
    outcome: [
      'Run inquiries, quotes, installs and after-sales from one consistent set of records.',
      'Settle payment and acceptance questions with signed documents, not memories.',
      'Give your sales and install team a lightweight system they will actually use.',
    ],
    whoFor: [
      'Window & door trading merchants and resellers',
      'Local installation teams and subcontract installers',
      'Independent sales agents who do not run a factory',
    ],
    useCases: [
      'Standardize how your team logs inquiries and quotes jobs',
      'Schedule installations and confirm acceptance on site',
      'Keep deposits, balances and after-sales records in one place',
    ],
    faqs: [
      { q: 'Who is this for?', a: 'Traders, dealers and installation teams. It contains no factory production or export forms — those are in SKU 02, 03 and 04.' },
      { q: 'What do I receive after purchase?', a: 'A ZIP with each form as a Fillable PDF and a Print-Ready PDF, in both A4 and US Letter.' },
      { q: 'Can I put my own brand on the forms?', a: 'Yes. Every form uses a [Your Business Name] placeholder with a neutral header — no MBORMC branding inside.' },
    ],
    buyUrl: payhipCheckout('01'),
    upsell: 'A standalone kit for dealers and installers. Need factory QC or export documents? See SKU 02–04.',
    related: [
      { slug: 'complete-archive', relation: 'Best value · save 44%', note: 'Run the shop and own the factory, export, sales and homeowner kits too — all five in one download.' },
      { slug: 'factory-qc-kit', relation: 'Add factory QC', note: 'Also run a workshop? SKU 02 adds the ISO quality closed loop this kit leaves out.' },
    ],
  },
  {
    slug: 'factory-qc-kit',
    code: 'SKU 02',
    name: 'Universal Factory ISO QC Toolkit',
    shortName: '通用工厂ISO品控包',
    coverLabel: 'ISO QC Toolkit',
    price: 167,
    priceLabel: '$167',
    tagline: 'A standard ISO closed-loop production & QC template set — general for any manufacturing factory.',
    badge: 'ISO quality',
    audience: 'General manufacturing, hardware, aluminium, building-material & OEM factories',
    formCount: '23 forms + 1 license',
    hero: '/images/toolkits/factory-qc-kit.webp',
    accent: '#22c55e',
    intro: 'A standard ISO closed-loop production and quality-control template set — general-purpose for metal, hardware, aluminium, building-material and custom manufacturing factories. It covers order review, incoming inspection, first article, IPQC patrol, final inspection, nonconformity handling, ECN, 8D, supplier audit, equipment calibration and RMA. No industry-specific window forms and no export documents — those live in SKU 03.',
    problem: [
      'Material arrives, gets mixed into a batch, and nobody can trace which supplier it came from.',
      'A customer audit or factory inspection comes up — and there is no consistent ISO document trail to show.',
      'Nonconformities, rework and calibration are handled by memory, so the same problems keep returning.',
    ],
    features: [
      'General-purpose — not limited to the window industry',
      'Complete ISO quality closed-loop workflow',
      'Meets customer audit and factory inspection requirements',
      'Suitable for hardware, aluminium, plastic and other OEM workshops',
      'Separate from export and window technical templates',
    ],
    included: [
      'F01 Order Review Form',
      'F02 Material IQC Inspection Record',
      'F03 FAI First Article Inspection Report',
      'F04 IPQC In-Process Patrol Inspection',
      'F05 Production Work Order',
      'F06 Material Issuance Slip',
      'F07 Material Return Slip',
      'F08 Supplementary Material Application',
      'F09 Batch Traceability Card',
      'F10 FQC Final Inspection Report',
      'F11 OQC Outgoing Inspection Record',
      'F12 Non-conforming Product Report (NCR)',
      'F13 Non-conformity Isolation Tag Record',
      'F14 Rework Order',
      'F15 Scrap Disposal Record',
      'F16 ECN Engineering Change Notice',
      'F17 8D Problem Solving Report',
      'F18 CAPA Corrective Action Request',
      'F19 SQA Supplier Audit Checklist',
      'F20 Supplier Performance Scorecard',
      'F21 Equipment Calibration Record',
      'F22 RMA Customer Return Record',
      'F23 Daily Production Output Report',
      '99 License & Legal Disclaimer',
    ],
    notIncluded: [
      'Window-specific technical sheets & export documents — in SKU 03',
      'Sales & marketing / lead-management templates — in SKU 04',
      'Dealer & installer front-office forms — in SKU 01',
    ],
    formDetails: [
      { code: 'F01', name: 'Order Review Form', desc: 'Review a customer order for feasibility, specs and requirements before it enters production — the ISO starting gate.' },
      { code: 'F02', name: 'Material IQC Inspection Record', desc: 'Inspect incoming material by supplier, batch and quantity, with a pass/reject decision before it enters the line.' },
      { code: 'F03', name: 'FAI First Article Inspection Report', desc: 'Document first-article dimensions and checks so the first approved piece becomes the production benchmark.' },
      { code: 'F04', name: 'IPQC In-Process Patrol Inspection', desc: 'Record scheduled patrol checks during production to catch drift before it becomes a batch of defects.' },
      { code: 'F05', name: 'Production Work Order', desc: 'Turn an order into a clear workshop instruction: specs, quantities, line, due date and stage sign-offs.' },
      { code: 'F06', name: 'Material Issuance Slip', desc: 'Track material issued to the line, with quantities and operator, so usage stays traceable.' },
      { code: 'F07', name: 'Material Return Slip', desc: 'Record unused or rejected material returned to stock, keeping inventory and batches accurate.' },
      { code: 'F08', name: 'Supplementary Material Application', desc: 'Request and authorize extra material for a job, with the reason and approval recorded.' },
      { code: 'F09', name: 'Batch Traceability Card', desc: 'Tie material lots, work orders and output to a single batch for full traceability.' },
      { code: 'F10', name: 'FQC Final Inspection Report', desc: 'The final quality gate — dimensions, appearance and function checked and signed before packing.' },
      { code: 'F11', name: 'OQC Outgoing Inspection Record', desc: 'Verify goods at the outgoing stage so only conforming products leave the factory.' },
      { code: 'F12', name: 'Non-conforming Product Report (NCR)', desc: 'Raise and document a nonconformity, its cause and its disposition — the core of the ISO correction loop.' },
      { code: 'F13', name: 'Non-conformity Isolation Tag Record', desc: 'Tag and isolate suspect product so nonconforming items cannot accidentally ship.' },
      { code: 'F14', name: 'Rework Order', desc: 'Assign and track rework with clear instructions, owner and reinspection result.' },
      { code: 'F15', name: 'Scrap Disposal Record', desc: 'Record scrap quantities, reason and disposal approval for cost and quality control.' },
      { code: 'F16', name: 'ECN Engineering Change Notice', desc: 'Control engineering changes with a before/after record and sign-off, so revisions do not cause confusion.' },
      { code: 'F17', name: '8D Problem Solving Report', desc: 'A structured 8-discipline report for root-cause analysis and permanent corrective action.' },
      { code: 'F18', name: 'CAPA Corrective Action Request', desc: 'Request, track and verify corrective and preventive actions through to closure.' },
      { code: 'F19', name: 'SQA Supplier Audit Checklist', desc: 'Audit suppliers on quality systems, process control and delivery with a scoreable checklist.' },
      { code: 'F20', name: 'Supplier Performance Scorecard', desc: 'Score suppliers across quality, delivery, price and service for objective vendor decisions.' },
      { code: 'F21', name: 'Equipment Calibration Record', desc: 'Track calibration dates, results and due dates to keep measuring equipment audit-ready.' },
      { code: 'F22', name: 'RMA Customer Return Record', desc: 'Log customer returns, reason, judgement and resolution in one traceable record.' },
      { code: 'F23', name: 'Daily Production Output Report', desc: 'Summarize daily output, good vs defective counts and downtime for a clear production picture.' },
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
      { q: 'What do I receive after purchase?', a: 'Each of the 23 forms (plus the license/disclaimer) as a Fillable PDF and a Print-Ready PDF, in A4 and US Letter.' },
    ],
    buyUrl: payhipCheckout('02'),
    upsell: 'SKU 03 adds window-specific technical sheets and full export documents on top of this ISO core.',
    related: [
      { slug: 'large-scale-factory-suite', relation: 'Next step up', note: 'SKU 03 keeps all 24 ISO documents here and adds window technical sheets plus full export paperwork.' },
      { slug: 'complete-archive', relation: 'Best value · save 44%', note: 'Add the shop, sales and homeowner kits as well — the complete archive, de-duplicated.' },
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
    tagline: 'Full-process suite for export factories — all of SKU 02, plus window technical sheets and complete export documents.',
    badge: 'For export',
    audience: 'Self-operated window & screen export factories, folding-door & fence manufacturers',
    formCount: '41 documents',
    hero: '/images/toolkits/large-scale-factory-suite.webp',
    accent: '#eab308',
    intro: 'A full-process management suite for self-operated custom window, screen, door and fence export factories. It includes ALL forms from SKU 02 Universal Factory ISO QC Toolkit, plus window-specific technical sheets and a complete export document set for FOB / CIF / DDP global shipment — from inquiry, dimension confirmation and glass BOM to sample sign-off, production scheduling, PSI, container loading, certificate of origin and shipment tracking.',
    problem: [
      'A big export order is split into batches — and no single log ties samples, work orders, packing and containers together.',
      'Bulk goods drift away from the approved sample, with no signed record of the agreed configuration.',
      'Container loading, invoices and origin certificates are assembled from memory — risking missing documents and shipment delays.',
    ],
    features: [
      'Fully includes all 24 documents from SKU 02 ISO QC Toolkit',
      'Window, screen, door & fence dedicated technical documents (W01–W08)',
      'Complete export document set for global shipping (E01–E09)',
      'Supports FOB / CIF / DDP international trade terms',
      'One set from inquiry, production and inspection through to shipment',
    ],
    included: [
      'All 24 documents from SKU 02 Universal Factory ISO QC Toolkit',
      'W01 Window & Door Inquiry Form',
      'W02 Custom Size Confirmation Sheet',
      'W03 Glass & Accessories BOM List',
      'W04 Tolerance & Installation Specification Record',
      'W05 Sample Approval Form',
      'W06 Window & Door Packing List',
      'W07 Site Technical Communication Record',
      'W08 Production Schedule',
      'E01 Commercial Invoice',
      'E02 Proforma Invoice (PI)',
      'E03 Pre-Shipment Inspection (PSI)',
      'E04 Container Loading Inspection Record',
      'E05 Packing Declaration',
      'E06 Certificate of Origin',
      'E07 Overseas Customer Complaint Report',
      'E08 Shipment Tracking Log',
      'E09 Bill of Lading Information Sheet',
    ],
    notIncluded: [
      'Strategy handbooks and the digital acquisition playbook — in SKU 04 Global Window & Screen Industry Master Bundle',
    ],
    formDetails: [
      { code: 'W01', name: 'Window & Door Inquiry Form', desc: 'Capture a project inquiry with window/door type, approximate sizes and requirements — the entry point for a custom export order.' },
      { code: 'W02', name: 'Custom Size Confirmation Sheet', desc: 'Lock in confirmed dimensions per opening with the customer signature, so bulk production matches what was agreed.' },
      { code: 'W03', name: 'Glass & Accessories BOM List', desc: 'List glass, mesh, hardware and accessories per order as a bill of materials for accurate purchasing and production.' },
      { code: 'W04', name: 'Tolerance & Installation Specification Record', desc: 'Record agreed tolerances and installation specs so overseas installation issues can be judged against a written standard.' },
      { code: 'W05', name: 'Sample Approval Form', desc: 'Log the sample configuration and capture the client sign-off — the reference bulk goods are measured against.' },
      { code: 'W06', name: 'Window & Door Packing List', desc: 'Detail carton contents, quantities and marks per shipment — the basis for packing and customs documents.' },
      { code: 'W07', name: 'Site Technical Communication Record', desc: 'Record technical questions and decisions with the overseas site so nothing is lost across time zones.' },
      { code: 'W08', name: 'Production Schedule', desc: 'Plan and track production slots against order and shipment deadlines in one visible schedule.' },
      { code: 'E01', name: 'Commercial Invoice', desc: 'A ready-to-fill commercial invoice for export customs clearance and payment.' },
      { code: 'E02', name: 'Proforma Invoice (PI)', desc: 'Issue a proforma invoice to confirm price, terms and scope before the order is placed.' },
      { code: 'E03', name: 'Pre-Shipment Inspection (PSI)', desc: 'Document the pre-shipment inspection result before goods leave the factory.' },
      { code: 'E04', name: 'Container Loading Inspection Record', desc: 'Record container and seal numbers, carton count, weight and loading photos — preventing missing or wrong items on ocean shipments.' },
      { code: 'E05', name: 'Packing Declaration', desc: 'Declare packing materials and conditions where required by destination customs.' },
      { code: 'E06', name: 'Certificate of Origin', desc: 'A template to support origin certification for preferential tariff treatment.' },
      { code: 'E07', name: 'Overseas Customer Complaint Report', desc: 'Log and investigate complaints from overseas clients with a clear cause-and-resolution loop.' },
      { code: 'E08', name: 'Shipment Tracking Log', desc: 'Track shipment milestones, documents and delivery status from dispatch to arrival.' },
      { code: 'E09', name: 'Bill of Lading Information Sheet', desc: 'Keep all bill-of-lading details in one sheet for smooth document hand-off.' },
    ],
    outcome: [
      'Run an export order from inquiry to container loading on one consistent document set.',
      'Ship FOB, CIF or DDP orders with the commercial and customs paperwork already templated.',
      'Keep bulk goods aligned with the approved sample and handle claims with written records.',
    ],
    whoFor: [
      'Self-owned window & screen export factories',
      'Folding-door, entry-door and aluminium fence manufacturers with export business',
      'Factories shipping FOB / CIF / DDP to global markets',
    ],
    useCases: [
      'Manage window-specific production from inquiry to dispatch',
      'Prepare invoices, packing lists, PSI and origin documents for export',
      'Track container loading and overseas shipments with less risk',
    ],
    faqs: [
      { q: 'Does this include SKU 02?', a: 'Yes. SKU 03 fully contains all 24 documents from SKU 02 Universal Factory ISO QC Toolkit, plus 8 window technical sheets and 9 export documents — 41 in total.' },
      { q: 'Which trade terms are covered?', a: 'The export set supports FOB, CIF and DDP global shipment scenarios.' },
      { q: 'Does it include the strategy handbooks?', a: 'No. The strategy handbooks — climate-zone material selection, material comparison, dealer evaluation, SOP overview and the digital acquisition playbook — are in SKU 04 Global Window & Screen Industry Master Bundle.' },
    ],
    buyUrl: payhipCheckout('03'),
    upsell: 'SKU 04 adds the sales & marketing system — CRM, ad tracking and lead follow-up — on top of this suite.',
    related: [
      { slug: 'master-bundle', relation: 'Next step up', note: 'SKU 04 keeps this entire 41-document suite and adds the sales growth layer — CRM, ads and follow-up.' },
      { slug: 'complete-archive', relation: 'Best value · save 44%', note: 'You already have the factory core. Add the shop and homeowner kits in the complete archive.' },
    ],
  },
  {
    slug: 'master-bundle',
    code: 'SKU 04',
    name: 'Global Window & Screen Industry Master Bundle',
    shortName: '行业大师合集',
    coverLabel: 'Master Bundle',
    price: 347,
    priceLabel: '$347',
    tagline: 'The industry master bundle — all 43 business forms from the shop, factory and export chain, plus five strategy handbooks for climate-zone material selection, dealer evaluation and digital acquisition.',
    badge: 'Best value',
    audience: 'Export sales teams, factory sales departments, overseas marketing operators',
    formCount: '43 forms + 5 guides',
    hero: '/images/toolkits/master-bundle.webp',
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
      { slug: 'complete-archive', relation: 'Complete the set · save 44%', note: 'SKU 04 covers factory, export and strategy handbooks. The archive adds the shop operations and homeowner kits.' },
      { slug: 'shop-operation-kit', relation: 'For the front desk', note: 'Running dealers or installers too? SKU 01 covers inquiries, quotes and after-sales.' },
    ],
  },
  {
    slug: 'homeowner-diy-kit',
    code: 'SKU 05',
    name: 'Homeowner DIY Window & Screen Kit',
    shortName: '业主DIY工具包',
    coverLabel: 'Homeowner Kit',
    price: 27,
    priceLabel: '$27',
    tagline: 'Simple DIY guides and checklists for homeowners, renters and self-install buyers.',
    badge: 'For homeowners',
    audience: 'End homeowners, renters, DIY buyers, local retail customers',
    formCount: '6 forms',
    hero: '/images/toolkits/homeowner-diy-kit.webp',
    accent: '#8b5cf6',
    intro: 'A simple DIY guide and checklist set for end homeowners, renters and self-install buyers — for people purchasing custom pet screen, no-drill window screen and DIY door screen. It includes a measurement guide, installation checklist, care instructions and a troubleshooting sheet. No factory documents and no trade forms — just the practical help a homeowner needs.',
    problem: [
      'You bought a custom screen or pet mesh — and are not sure how to measure, install or care for it properly.',
      'A no-drill screen looks simple until the fit is off and you cannot work out what went wrong.',
      'When something fails, there is no checklist to tell you whether it is installation, care or a product issue.',
    ],
    features: [
      'Made for end consumers — not factories or traders',
      'Focused on DIY and renter-friendly no-drill screens',
      'Simple measurement and installation guidance',
      'Easy to share with retail buyers',
      'Low price — ideal as a retail add-on sale',
    ],
    included: [
      'DIY Measuring Guide Sheet',
      'Window Screen Installation Checklist',
      'No-drill Installation Step Record',
      'Pet Screen Care & Maintenance Guide',
      'Common Issue Troubleshooting Sheet',
      'Post-install Check Form',
    ],
    notIncluded: [
      'This is the DIY consumer edition — no factory, trade or business forms',
    ],
    formDetails: [
      { code: '01', name: 'DIY Measuring Guide Sheet', desc: 'A plain-language guide to measuring your window opening correctly, with mm/inch fields and photo tips to avoid size errors.' },
      { code: '02', name: 'Window Screen Installation Checklist', desc: 'A step-by-step checklist for fitting a window screen — from frame prep to spline and final fit.' },
      { code: '03', name: 'No-drill Installation Step Record', desc: 'Record each step of a no-drill, renter-friendly installation so you can retrace it if anything is off.' },
      { code: '04', name: 'Pet Screen Care & Maintenance Guide', desc: 'How to clean and care for pet-resistant mesh so it stays taut and lasts longer.' },
      { code: '05', name: 'Common Issue Troubleshooting Sheet', desc: 'A quick-reference sheet for common problems — loose mesh, gaps, squeaks — with likely causes and fixes.' },
      { code: '06', name: 'Post-install Check Form', desc: 'A final check after installation — fit, tension, finish and function — to confirm the job is done right.' },
    ],
    outcome: [
      'Measure, install and check a DIY screen with confidence.',
      'Care for pet mesh correctly so it lasts longer and stays good-looking.',
      'Troubleshoot common issues without guessing or calling for help.',
    ],
    whoFor: [
      'Homeowners and renters installing their own screens',
      'DIY buyers of custom pet screen and no-drill window screen',
      'Local retail customers who want a simple guide with their purchase',
    ],
    useCases: [
      'Measure a window opening correctly before ordering',
      'Install a no-drill or DIY door screen step by step',
      'Care for and troubleshoot a screen after installation',
    ],
    faqs: [
      { q: 'Is this for businesses or homeowners?', a: 'Homeowners, renters and DIY buyers. It contains no factory or trade forms — those are in SKU 01–04.' },
      { q: 'What do I receive after purchase?', a: 'Each of the 6 guides/checklists as a Fillable PDF and a Print-Ready PDF, in A4 and US Letter.' },
      { q: 'Does it cover pet screens?', a: 'Yes — it includes a pet-screen care guide and covers custom pet mesh installation.' },
    ],
    buyUrl: payhipCheckout('05'),
    upsell: 'Buying for a business? See SKU 01–04 for dealer, factory and export toolkits.',
    related: [
      { slug: 'complete-archive', relation: 'Best value · save 44%', note: 'Need the business kits as well? Get all five toolkits in one de-duplicated archive.' },
      { slug: 'shop-operation-kit', relation: 'For the trade', note: 'Installing for clients? SKU 01 covers quotes, scheduling, acceptance and after-sales.' },
    ],
  },
  {
    slug: 'complete-archive',
    code: 'SKU 06',
    name: 'Complete Archive — All 5 Toolkits',
    shortName: '全家桶合集',
    coverLabel: 'Complete Archive',
    price: 497,
    priceLabel: '$497',
    tagline: 'Every toolkit in one bundle — shop operations, factory QC, full-process export, strategy handbooks and homeowner planning. Save 44%.',
    badge: 'All 5 · save 44%',
    audience: 'Full-service dealers, factory + trade businesses, export companies, teams standardizing every stage',
    formCount: '5 kits · 60 documents',
    hero: '/images/toolkits/complete-archive.webp',
    accent: '#b8860b',
    intro: 'All five MBORMC toolkits collected into one complete archive — from the shop front desk, through the factory floor, to the export desk and the homeowner. Buy once and own the whole system. Nested kits are de-duplicated (SKU 02 is inside 03, both inside 04), so every file appears once.',
    problem: [
      'Your business touches every stage — front desk, factory, export and after-sales — but the records are scattered across different tools.',
      'Buying kits one by one means paying full price for each, and discovering later that you needed the others too.',
      'Nested kits overlap, so a naive bundle ships duplicate files and looks unprofessional.',
    ],
    features: [
      'All five toolkits in a single download',
      'Save $388 — 44% off the $885 separate price',
      'De-duplicated — nested files appear only once',
      'Lifetime updates across every toolkit',
      'Covers shop, factory, export, sales and homeowner',
    ],
    included: [
      'SKU 01 Local Window & Screen Shop Operation Kit (13 forms)',
      'SKU 02 Small-Medium Factory Production & QC Toolkit (20 forms)',
      'SKU 03 Large-Scale Window Factory Full-Process Management Suite (43 forms, incl. 01 & 02)',
      'SKU 04 Global Window & Screen Industry Master Bundle (43 forms + 5 strategy handbooks)',
      'SKU 05 Homeowner Window & Screen DIY Planning Kit (12 homeowner worksheets)',
    ],
    notIncluded: [
      'No physical products — this is a digital download only',
    ],
    formDetails: [
      { code: '01', name: 'Local Window & Screen Shop Operation Kit', desc: 'The daily forms a window & screen shop runs on: inquiry, survey, measurement, quote, order, install, acceptance, warranty, after-sales, plus 4 homeowner sheets.' },
      { code: '02', name: 'Small-Medium Factory Production & QC Toolkit', desc: 'A complete production and quality closed loop for any workshop — order review, IQC, FAI, IPQC, FQC/OQC, NCR, 8D, CAPA, ECN, material handling, supplier performance and calibration.' },
      { code: '03', name: 'Large-Scale Window Factory Full-Process Management Suite', desc: 'Everything in SKU 02 plus window technical sheets and full export documents — PSI, packing, certificate of origin, container loading and tracking.' },
      { code: '04', name: 'Global Window & Screen Industry Master Bundle', desc: 'Everything in SKU 03 plus five strategy handbooks — climate-zone material selection, aluminium and mesh comparison, dealer evaluation, SOP overview and a full digital acquisition playbook.' },
      { code: '05', name: 'Homeowner Window & Screen DIY Planning Kit', desc: 'Twelve homeowner worksheets for house projects — whole-home inventory, self-measurement, material selection, multi-supplier comparison, budget master, contract review, delivery and installation acceptance, warranty log.' },
    ],
    outcome: [
      'One archive covers every stage — front desk, factory, export, sales and customer.',
      'Save $388 versus buying all five kits separately.',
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
      { q: 'How much do I save?', a: 'Bought separately the five kits cost $885. The archive is $497 — you save $388, or 44%.' },
      { q: 'Do I get future updates?', a: 'Yes. Lifetime access to updates across all five toolkits. Re-download any time from your Payhip account.' },
      { q: 'What do I receive after purchase?', a: 'A de-duplicated set of every document as a Fillable PDF and a Print-Ready PDF, in A4 and US Letter.' },
    ],
    buyUrl: payhipCheckout('06'),
    upsell: 'Already own one kit? The archive still pays for itself — compare the $497 bundle price to what you already spent.',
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
  { feature: 'Export & scale operations forms (6)', s1: false, s2: false, s3: true,  s4: true,  s5: false, s6: true },
  { feature: 'Strategy handbooks (5)', s1: false, s2: false, s3: false, s4: true,  s5: false, s6: true },
  { feature: 'Homeowner planning worksheets (12)', s1: false, s2: false, s3: false, s4: false, s5: true,  s6: true },
];

export function getToolkit(slug: string) {
  return TOOLKITS.find((t) => t.slug === slug);
}
